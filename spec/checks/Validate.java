// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;
import org.eclipse.emf.ecore.resource.Resource;
import org.eclipse.xtext.diagnostics.Severity;
import org.eclipse.xtext.resource.IResourceServiceProvider;
import org.eclipse.xtext.util.CancelIndicator;
import org.eclipse.xtext.validation.CheckMode;
import org.omg.sysml.interactive.SysMLInteractive;

// Use the Pilot's language services directly. The interactive process()
// convenience method selects SysML even for text read from a KerML file.
class Validate {
  public static void main(String[] args) throws Exception {
    if (args.length < 2 || args.length > 3 ||
        (args.length == 3 && !args[2].equals("--joined"))) {
      throw new IllegalArgumentException("Expected sysml.library path [--joined]");
    }
    var library = Path.of(args[0]).toAbsolutePath();
    for (var file : List.of("Systems Library/Requirements.sysml",
        "Kernel Libraries/Kernel Semantic Library/Base.kerml",
        "Kernel Libraries/Kernel Data Type Library/ScalarValues.kerml")) {
      if (!Files.isRegularFile(library.resolve(file))) {
        throw new IllegalArgumentException("Missing library file: " + file);
      }
    }
    boolean joined = args.length == 3;
    var input = Path.of(args[1]);
    List<Path> files;
    try (var paths = Files.walk(input)) {
      files = paths.filter(Files::isRegularFile)
          .filter(p -> p.toString().endsWith(".sysml") ||
                       p.toString().endsWith(".kerml"))
          .sorted().toList();
    }
    if (files.isEmpty()) {
      throw new IllegalArgumentException("No SysML or KerML source in " + input);
    }

    org.apache.log4j.BasicConfigurator.configure();
    org.apache.log4j.Logger.getRootLogger().setLevel(org.apache.log4j.Level.WARN);
    var engine = SysMLInteractive.createInstance();
    engine.setVerbose(false);
    engine.loadLibrary(library.toString());
    var combined = new StringBuilder();
    // Index all files before validation, including forward references.
    for (var file : files) {
      var source = Files.readString(file);
      if (source.isBlank()) {
        throw new IllegalArgumentException(file + ":1:1: Empty model");
      }
      if (joined && file.toString().endsWith(".sysml")) {
        combined.append(source).append('\n');
      } else {
        load(engine, file.toString(), source);
      }
    }
    if (joined) load(engine, "Joined.sysml", combined.toString());

    boolean failed = false;
    for (var resource : engine.getInputResources()) {
      if (!validate(resource)) failed = true;
    }
    if (failed) System.exit(1);
    System.out.printf("Validated %d source files (%s).%n", files.size(),
        joined ? "joined SysML" : "separate resources");
  }

  static void load(SysMLInteractive engine, String name, String source)
      throws Exception {
    var resource = engine.createResource(name);
    var bytes = source.getBytes(StandardCharsets.UTF_8);
    resource.load(new ByteArrayInputStream(bytes), Map.of());
    engine.addInputResource(resource);
    engine.addResourceToIndex(resource);
  }

  static boolean validate(Resource resource) {
    var uri = resource.getURI();
    var services = IResourceServiceProvider.Registry.INSTANCE
        .getResourceServiceProvider(uri);
    var issues = services.getResourceValidator().validate(
        resource, CheckMode.ALL, CancelIndicator.NullImpl);
    int syntax = 0, semantic = 0, warnings = 0;
    for (var issue : issues) {
      if (issue.getSeverity() == Severity.WARNING) warnings++;
      else if (issue.getSeverity() != Severity.ERROR) continue;
      else if (issue.isSyntaxError()) syntax++;
      else semantic++;
      System.err.printf("%s:%s:%s: %s: %s%n", uri.toFileString(),
          issue.getLineNumber(), issue.getColumn(), issue.getSeverity(),
          issue.getMessage());
    }
    System.out.printf("%s | syntax %d | semantic %d | warnings %d%n",
        uri.toFileString(), syntax, semantic, warnings);
    return syntax + semantic + warnings == 0;
  }
}
