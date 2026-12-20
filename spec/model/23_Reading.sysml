// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package Reading {
    private import Authoring::*;

    metadata <D01> entryD01 : Digest
        about InterfaceBaseline::mandatory::technicalGraphics::dataFidelity {
        :>> citation = "Nicolas P. Rougier, Michael Droettboom and Philip E.
            Bourne, Ten Simple Rules for Better Figures, PLOS Computational
            Biology 10(9), e1003833 (2014), doi:10.1371/journal.pcbi.1003833";
        :>> locator = "Rule 7, p. 3 and figure 6, p. 5";
        :>> observation = "Setting a disc’s radius proportional to a quantity
            squares the ratio of visible areas. Two values in the ratio 3 to 1
            then occupy areas in the ratio 9 to 1. In the adjoining example,
            starting bars partway up the scale makes small differences occupy
            most of the visible height.";
        :>> caution = "A shared zero matters when a length represents a total. A
            plot of deviation can instead measure displacement from a named
            reference.";
        :>> application = "In the LLP64 example, compare a four-byte long with
            an eight-byte pointer. Count four and eight equal cells from a
            common origin, check the byte labels, then switch to LP64 and verify
            that the rows match.";
        :>> related = "IF-FIG-02 IF-FIG-03 IF-PLATE-03 IF-PLATE-06";
        :>> subjects = "*";
        :>> tasks = "compare diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D02> entryD02 : Digest
        about InterfaceBaseline::mandatory::figurePractice::readerTask {
        :>> citation = "Felice C. Frankel and Angela H. DePace, Visual
            Strategies: A Practical Guide to Graphics for Scientists and
            Engineers, Yale University Press, first printing (2012)";
        :>> locator = "Overview, pp. 12–13 and Process and Time, pp. 44–45";
        :>> observation = "The authors ask what the viewer should notice first,
            who will be looking and whether the drawing explains a result or
            invites discovery. In the transfer printing sequence, four stills
            show the stamp lifting objects from one surface and releasing them
            onto another. Each frame names the operation, so a reader can
            compare the two peeling speeds without replaying the sequence.";
        :>> caution = "Equal gaps between pictures establish an order. They give
            no measure of the time spent on each operation.";
        :>> application = "For a carry trace, let the reader compare the initial
            state, the first change and the settled output on paper. Give each
            state its gate delay and wire values. Preserve the intermediate
            ticks in a table so readers can check when the carry arrived.";
        :>> related = "IF-PLATE-01 IF-PLATE-02 IF-PLATE-04 IF-STORY-03
            IF-ACC-11";
        :>> subjects = "*";
        :>> tasks = "understand predict compare manipulate";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D03> entryD03 : Digest
        about InterfaceBaseline::mandatory::composition::proximity {
        :>> citation = "Felice C. Frankel, The Visual Elements—Design: A
            Handbook for Communicating Science and Engineering, University of
            Chicago Press, first printing (2024)";
        :>> locator = "Chapter 3, figures 3.45a and 3.45b, p. 141";
        :>> observation = "Four labels identify motions of a pitching machine.
            In the revision, two groups of aligned labels flank the drawing,
            with short horizontal leaders or a single right-angle turn. The
            arrows for the machine’s movement remain inside the drawing, giving
            the reader separate cues for identifying a part and following its
            motion.";
        :>> caution = "A right-angle leader can resemble an electrical
            connection. Copying the line style into a circuit could introduce a
            false signal path.";
        :>> application = "In a full adder, place each signal name beside its
            wire where possible. Trace every remaining leader to its endpoint in
            a monochrome proof, checking that no callout looks like a branch or
            a junction and that the smallest labels retain their size.";
        :>> related = "IF-LAY-07 IF-PLATE-04 IF-PLATE-05 IF-REC-04 IF-QA-02";
        :>> subjects = "*";
        :>> tasks = "understand diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D04> entryD04 : Digest
        about InterfaceBaseline::recommendations::designAdvice::directLabels {
        :>> citation = "Claus O. Wilke, Fundamentals of Data Visualization: A
            Primer on Making Informative and Compelling Figures, O’Reilly, first
            edition (2019), fourth release (2020)";
        :>> locator = "Chapter 20, figures 20-5 through 20-8, pp. 248–251";
        :>> observation = "Four indexed price curves end at distinct heights.
            Alphabetical order in the key sends the reader back and forth
            between the names and curves. Sorting the key by the order of the
            endpoints adds a positional cue that survives loss of colour.
            Placing the names at the endpoints removes that lookup altogether.";
        :>> caution = "Endpoints can coincide or exchange order in a live plot.
            Sorting names on every update would move the reader’s reference
            points.";
        :>> application = "In a timing diagram, label each signal on its own row
            and keep the row order fixed while the cursor moves. Check the
            identifier, waveform and current bit together in light, dark and
            grayscale views. Choose label ink for its actual background even
            when the trace uses a different shade.";
        :>> related = "IF-REC-04 IF-REC-05 IF-COL-04 IF-CON-04 IF-PLATE-03
            IF-QA-02";
        :>> subjects = "*";
        :>> tasks = "understand compare manipulate diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D05> entryD05 : Digest
        about InterfaceBaseline::mandatory::figurePractice::attention {
        :>> citation = "Wolfhard Lawrenz (ed.), CAN System Engineering: From
            Theory to Practical Applications, 2nd ed., 2013";
        :>> locator = "W. Lawrenz, §1.2.3, pp. 8–9, Fig. 1.3";
        :>> observation = "The arbitration diagram aligns each node’s
            transmitted and received bits with a fifth trace for the shared bus.
            A shaded column at identifier bit 7 marks the first disagreement.
            The node sending a recessive bit sees the dominant level on the bus
            and yields, while the other frame continues.";
        :>> caution = "The view shows logical bit values. It omits the
            propagation delays that determine when a physical receiver can
            sample them.";
        :>> application = "Ask the reader to find the first bit where a sender’s
            intended value differs from the bus. Keep the bit number, both
            values and the identity of the sender together in the narrow view.
            In a static table, mark the point where that node changes from
            transmitting to listening.";
        :>> related = "IF-PLATE-02 IF-PLATE-03 IF-ACC-11";
        :>> subjects = "networks embedded-systems digital-logic";
        :>> tasks = "predict diagnose compare";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D06> entryD06 : Digest
        about InterfaceBaseline::mandatory::exposition::reasoning {
        :>> citation = "Edward Ashford Lee and Sanjit Arunkumar Seshia,
            Introduction to Embedded Systems: A Cyber-Physical Systems Approach,
            2nd ed., version 2.2, 2017";
        :>> locator = "§3.3, pp. 50 and 58–59, Example 3.4, Figs. 3.4 and 3.7";
        :>> observation = "Two garage counters place the output on different
            parts of a state diagram. When the first car enters an empty garage,
            the Mealy transition emits one. The Moore model reports the state at
            the start of that reaction, so its output is still zero even though
            the next state is one.";
        :>> caution = "This discrepancy concerns the two machines drawn and the
            authors’ convention for observing a reaction. Both the initial state
            and the observation instant matter.";
        :>> application = "For a step control on a digital counter, name the
            state before the edge, the value emitted at the edge and the state
            afterwards. Ask the reader to predict the first output after reset
            and distinguish a missing output from a zero.";
        :>> related = "IF-STORY-03 IF-PLATE-04 IF-PLATE-07";
        :>> subjects = "digital-logic embedded-systems programming";
        :>> tasks = "understand compare predict manipulate";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D07> entryD07 : Digest
        about InterfaceBaseline::mandatory::technicalGraphics::quantities {
        :>> citation = "Larry L. Peterson and Bruce S. Davie, Computer Networks:
            A Systems Approach, 5th ed., Morgan Kaufmann, 2011 (© 2012)";
        :>> locator = "§3.2, pp. 207–208, Fig. 3.16";
        :>> observation = "Peterson and Davie explain how to read a header one
            32-bit word at a time. The flags start at position 16 and the next
            field starts at 19. Subtracting the two positions gives three bits,
            a reading more precise than estimating the width of the printed
            box.";
        :>> caution = "The rightmost label 31 identifies a bit within the word.
            Treating it as an exclusive boundary would lose one bit.";
        :>> application = "In a bit diagram, label the positions counted and the
            direction of numbering. Ask the reader to recover the width of a
            field that ends at the edge. For positions 19 through 31 inclusive,
            the text and drawing should both give 13 bits.";
        :>> related = "IF-FIG-03 IF-PLATE-03";
        :>> subjects = "networks computer-systems computer-arithmetic
            digital-logic internet-history";
        :>> tasks = "understand compare";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D08> entryD08 : Digest
        about InterfaceBaseline::mandatory::technicalGraphics::representation {
        :>> citation = "Robert Bosch GmbH (ed.), Bosch Automotive Electrics and
            Automotive Electronics: Systems and Components, Networking and
            Hybrid Drive, 5th ed. (2007), 2014 reprint";
        :>> locator = "Basic principles of networking, p. 71, Figs. 2 and 3";
        :>> observation = "The bus and star illustrations use the same device
            symbol and place both drawings side by side. Short branches join a
            common line in one panel. In the other, a separate line from each
            device ends at a central component. The text defines the drawing as
            a record of connectivity.";
        :>> caution = "The panels contain different numbers of devices.
            Measuring cable length or comparing costs from the drawing would
            require further information.";
        :>> application = "Compare two ways to connect the same four endpoints.
            Keep their labels fixed, mark every connection to the shared line
            and name the hub in the star. Ask which paths remain after one
            specified link is removed.";
        :>> related = "IF-FIG-01 IF-PLATE-03 IF-PLATE-04";
        :>> subjects = "networks embedded-systems computer-systems";
        :>> tasks = "understand compare diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D09> entryD09 : Digest
        about InterfaceBaseline::mandatory::exposition::reasoning {
        :>> citation = "Giorgio C. Buttazzo, Hard Real-Time Computing Systems:
            Predictable Scheduling Algorithms and Applications, 3rd ed., 2011";
        :>> locator = "Chapter 2, pp. 47–48, Fig. 2.24. Chapter 7, §7.2,
            p. 208, Fig. 7.4 and §7.6.1, pp. 215–216, Fig. 7.8.";
        :>> observation = "Paired schedules keep the arrivals, deadlines and
            time scale fixed while processor speed doubles. At the higher speed
            a lower-priority task acquires a shared resource before its
            competitor arrives. The higher-priority task now has to wait and
            finishes one time unit past its deadline even though its own
            execution takes half as long. Chapter 7 shows how a third task
            can extend the wait by preempting the lock holder. Priority
            inheritance raises the holder’s priority when the higher-priority
            task blocks.";
        :>> caution = "The example depends on the order of resource acquisition.
            A lower average response time alone cannot establish that each task
            meets its deadline.";
        :>> application = "When comparing schedules, preserve the deadline
            marker and label the interval in which a resource is held. Let the
            reader predict the finish time after a speed change, then compare
            the wait and execution intervals separately.";
        :>> related = "IF-STORY-03 IF-FIG-02 IF-PLATE-03 IF-SWQ-07";
        :>> subjects = "computer-systems embedded-systems algorithms";
        :>> tasks = "predict compare diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D10> entryD10 : Digest
        about InterfaceBaseline::mandatory::technicalGraphics::quantities {
        :>> citation = "Thomas Nolte, Hans A. Hansson, Mikael Nolin and
            Sasikumar Punnekkat (ch. 13), Mathieu Grenier, Lionel Havet and
            Nicolas Navet (ch. 14), in Nicolas Navet and Françoise Simonot-Lion
            (eds.), Automotive Embedded Systems Handbook, 2009";
        :>> locator = "§13.2.1, p. 13-4, Fig. 13.2 and §14.2.4.1, pp. 14-5–14-6,
            Tables 14.1–14.2";
        :>> observation = "The network drawing locates a gateway between several
            buses and the text explains why receivers can see a message at
            different times. A separate scheduling example gives time and slot
            number distinct rows. Its table of neighbours makes the wrap from
            the last slot of a period to the first explicit.";
        :>> caution = "A release slot identifies when a message becomes eligible
            for transmission. It cannot establish when a receiver beyond a
            gateway will receive it.";
        :>> application = "For a four-slot schedule, show the slot numbers
            alongside 0, 2, 4 and 6 ms. Ask what follows the fourth slot and
            label the next release as slot one at 8 ms. Put any measured arrival
            time on a separate row and identify its observation point.";
        :>> related = "IF-FIG-03 IF-PLATE-03 IF-PLATE-06";
        :>> subjects = "networks embedded-systems algorithms";
        :>> tasks = "understand predict compare";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D11> entryD11 : Digest
        about InterfaceBaseline::mandatory::figurePractice::readerTask {
        :>> citation = "Michael Kerrisk, The Linux Programming Interface: A
            Linux and UNIX System Programming Handbook, No Starch Press, 2010";
        :>> locator = "§5.4, pp. 95–96, Fig. 5-2";
        :>> observation = "Three columns distinguish a process’s file
            descriptors, open file descriptions and inodes. Several paths meet
            in the middle column. Others converge only at the inode. The
            accompanying cases explain why a shared file can have independent
            offsets.";
        :>> caution = "Two paths ending at one inode leave the sharing of the
            current file offset undecided. The reader needs to see the
            intermediate references.";
        :>> application = "Give two processes one descriptor each for the same
            regular file and ask whether reading through one changes the
            position seen through the other. Trace the paths to the first common
            object and mark which object stores the offset. State this
            relationship in the text alternative.";
        :>> related = "IF-PLATE-01 IF-PLATE-04 IF-FIG-01";
        :>> subjects = "computer-systems programming storage";
        :>> tasks = "understand predict diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D12> entryD12 : Digest
        about InterfaceBaseline::mandatory::figurePractice::canonicalData {
        :>> citation = "Chris Sanders, Practical Packet Analysis: Using
            Wireshark to Solve Real-World Network Problems, 3rd ed., No Starch
            Press, 2017";
        :>> locator = "Chapter 3, pp. 45–46, Fig. 3-5";
        :>> observation = "Sanders labels three regions of a single window and
            explains the dependency between their selections. Choosing a row
            determines which record appears in detail. Selecting a field in that
            record identifies the corresponding bytes. The overview remains
            visible throughout.";
        :>> caution = "The printed screenshot establishes where to look. Its
            small labels carry too little detail for a reader to reconstruct
            every field from the image alone.";
        :>> application = "In a message inspector, let a reader select the
            visible From field and find the exact source line behind the
            displayed domain. Keep a textual field name beside the selection and
            repeat it with the source line when the panels stack.";
        :>> related = "IF-PLATE-06 IF-PLATE-07 IF-READ-03";
        :>> subjects = "networks email-security computer-systems";
        :>> tasks = "understand manipulate diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D13> entryD13 : Digest
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> citation = "James Forshaw, Attacking Network Protocols: A Hacker’s
            Guide to Capture, Analysis, and Exploitation, No Starch Press,
            2018";
        :>> locator = "Chapter 3, p. 39, Fig. 3-2";
        :>> observation = "Three vertically aligned eight-bit rows follow a
            positive integer through bit inversion and addition of one. Each row
            pairs its bit pattern with hexadecimal and signed decimal readings.
            The intermediate value makes the one-unit difference between
            complementing and negating visible.";
        :>> caution = "Negating a value changes the bit pattern in general.
            Reinterpreting unchanged bits as signed is a distinct operation, and
            the most negative value has no positive counterpart of the same
            signed width.";
        :>> application = "For four bits, put 0011, 1100 and 1101 in successive
            rows and label the transitions. Ask why 1101 can mean either 13 or
            −3, then check what the same fixed-width steps do to 1000.";
        :>> related = "IF-PLATE-03 IF-PLATE-06 IF-STORY-03";
        :>> subjects = "computer-arithmetic computer-systems digital-logic
            programming";
        :>> tasks = "understand compare predict";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D14> entryD14 : Digest
        about InterfaceBaseline::mandatory::technicalGraphics::quantities {
        :>> citation = "Craig Smith, The Car Hacker’s Handbook: A Guide for the
            Penetration Tester, No Starch Press, 2016";
        :>> locator = "Chapter 2, p. 19, Fig. 2-4";
        :>> observation = "Smith places field spans above individual digits and
            two signal traces beneath them. A reader can move vertically from a
            named portion of the frame to the corresponding stretch of signal.
            Several labels run vertically to fit the narrow columns.";
        :>> caution = "This is a dense overview. Without a calibrated time axis
            the trace cannot support a numerical delay estimate, and shrinking
            the figure further would make the annotations difficult to read.";
        :>> application = "Give an adder timing diagram a shared horizontal
            scale and a labelled instant cutting across input, carry and sum. At
            narrow widths, repeat that instant in a short detail view with
            horizontal labels. Identify simulated delays and their units beside
            the axis.";
        :>> related = "IF-FIG-03 IF-PLATE-03 IF-PLATE-05";
        :>> subjects = "digital-logic embedded-systems networks";
        :>> tasks = "understand compare predict";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D15> entryD15 : Digest
        about InterfaceBaseline::mandatory::technicalGraphics::dataFidelity {
        :>> citation = "Randall Hyde, The Book of I²C: A Guide for Adventurers,
            first printing, 2023";
        :>> locator = "§2.1, pp. 16–17, Figs. 2-1 to 2-3";
        :>> observation = "Hyde first places the data line above the clock and
            labels intervals in which a data bit must remain stable or may
            change. The next diagram uses the same arrangement to explain a
            start condition, where the data line falls while the clock is high.
            The byte diagram then aligns eight bit positions and a separate
            acknowledgement with successive clock pulses.";
        :>> caution = "The paired outlines of the data line allow either bit
            value. Reading them as an observed waveform would invent a
            particular byte.";
        :>> application = "Pair the protocol template with a concrete byte such
            as 0x81, marking the first and last data bits high and the six
            between them low. Ask the reader to locate the ninth pulse and name
            the device responsible for acknowledging the byte. Give the
            acknowledgement its own label in the text alternative.";
        :>> related = "IF-FIG-02 IF-PLATE-03 IF-ACC-11";
        :>> subjects = "embedded-systems networks digital-logic";
        :>> tasks = "understand compare predict";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D16> entryD16 : Digest
        about InterfaceBaseline::mandatory::digitalAddition::fullAdder {
        :>> citation = "Suzanne J. Matthews, Tia Newhall and Kevin C. Webb, Dive
            Into Systems: A Gentle Introduction to Computer Systems, 2022, ISBN
            978-1-7185-0136-2";
        :>> locator = "Chapter 5, pp. 251–252, figures 5-12 to 5-14";
        :>> observation = "The gate drawing and the first block symbol expose
            the same two inputs and two results. Adding an input for the
            previous column changes what the block can do. The next drawing
            connects four such blocks, then encloses them in a single unit with
            wider operands.";
        :>> caution = "The book leaves the internal design of the three-input
            cell as an exercise. The outline of the block alone cannot explain
            how the two possible sources of a carry combine.";
        :>> application = "Trace 0111 + 0001 from bit 0 to bit 1. Keep the first
            cell’s carry visible when opening the second cell and ask which gate
            changes its sum. Check that the expanded and collapsed drawings
            report the same sum and outgoing carry.";
        :>> related = "IF-ADD-02 IF-ADD-03 IF-PLATE-03 IF-PLATE-06";
        :>> subjects = "digital-logic";
        :>> tasks = "understand manipulate predict";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D17> entryD17 : Digest
        about InterfaceBaseline::mandatory::technicalGraphics::quantities {
        :>> citation = "Jon Stokes, Inside the Machine: An Illustrated
            Introduction to Microprocessors and Computer Architecture, seventh
            printing, 2007";
        :>> locator = "Chapter 3, pp. 44 and 46, figures 3-6 and 3-7";
        :>> observation = "The two diagrams give equal horizontal space to each
            nanosecond and mark clock boundaries separately. A reader can follow
            one instruction through four stages or count the instructions that
            have finished at a given instant. Overlapping the stages changes the
            second count even though the first instruction still takes four
            nanoseconds.";
        :>> caution = "The example assigns equal durations to the stages. Its
            completion rate depends on a steady supply of independent
            instructions and omits the cost of separating stages.";
        :>> application = "In a pipeline comparison, label instructions A, B and
            C as well as giving them distinct colours. Ask when A finishes and
            how many instructions have finished by the end of the sixth
            nanosecond. Label any change of clock period so that the reader can
            compare elapsed times directly.";
        :>> related = "IF-FIG-03 IF-PLATE-03 IF-COL-04 IF-STORY-04";
        :>> subjects = "computer-systems digital-logic";
        :>> tasks = "compare predict";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D18> entryD18 : Digest
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> citation = "Randall Hyde, Write Great Code, Volume 1: Understanding
            the Machine, second edition, 2020";
        :>> locator = "Section 2.7, p. 26, tables 2-5 and 2-6";
        :>> observation = "Hyde repeats the same input rows in tables for signed
            and unsigned widening. The narrower columns show hexadecimal digits
            and the last column spells out all the bits. Matching a row across
            tables isolates exactly which high bits depend on the
            interpretation.";
        :>> caution = "Inputs with their highest bit clear hide the difference
            between these operations. The example assumes two’s complement for
            signed values.";
        :>> application = "Keep the low byte 0xFE visible while widening it to
            sixteen bits. Ask which interpretation preserves −2 as 0xFFFE and
            which preserves 254 as 0x00FE. Repeat with 0x7E to show when both
            operations agree.";
        :>> related = "IF-PLATE-03 IF-STORY-03 IF-FIG-01";
        :>> subjects = "computer-arithmetic computer-systems programming";
        :>> tasks = "compare manipulate predict";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D19> entryD19 : Digest
        about InterfaceBaseline::mandatory::programmingModels::environment {
        :>> citation = "Randal E. Bryant and David R. O’Hallaron, Computer
            Systems: A Programmer’s Perspective, third edition, Global Edition,
            2016";
        :>> locator = "Section 2.1.3, p. 82, figures 2.5 and 2.6";
        :>> observation = "A short routine prepares an integer, its
            floating-point conversion and its address. The table groups the byte
            dumps by type, repeating the same machine order in each group.
            Reversing the bytes explains the numerical examples across these
            machines, while the pointer rows also vary in length and address.";
        :>> caution = "These observations describe particular builds and
            executions. A pointer’s printed bytes cannot predict the location of
            the same object on another run.";
        :>> application = "In the bitmap example, keep the file offsets fixed
            while comparing the bytes with a C object. Decode 80 07 00 00 as the
            little-endian width 1,920 and locate the first byte of the height.
            Ask which fields an eight-byte read starting at the width would
            include.";
        :>> related = "IF-ABI-02 IF-PLATE-03 IF-STORY-04";
        :>> subjects = "computer-systems programming";
        :>> tasks = "compare diagnose understand";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D20> entryD20 : Digest
        about InterfaceBaseline::mandatory::programmingModels::threeModels {
        :>> citation = "W. Richard Stevens, Bill Fenner and Andrew M. Rudoff,
            UNIX Network Programming: The Sockets Networking API, vol. 1, 3rd
            ed., Addison-Wesley, 2004";
        :>> locator = "§1.11, pp. 28–29, Fig. 1.17";
        :>> observation = "A two-column comparison of ILP32 and LP64 keeps
            unchanged types alongside the types that widen. A reader following
            the int row sees 32 bits on both sides, while the pointer and long
            rows diverge. The text follows this difference into a decision about
            the width of a length argument in an interface.";
        :>> caution = "The comparison covers two Unix models. It cannot
            establish how wide long is on every system with 64-bit pointers.";
        :>> application = "Add LLP64 alongside LP64. Ask which of the two can
            represent every unsigned 64-bit value in unsigned long. Keep the int
            and pointer rows visible so the reader can rule out both as
            explanations for the difference.";
        :>> related = "IF-ABI-01 IF-ABI-04 IF-PLATE-03 IF-STORY-04";
        :>> subjects = "computer-systems programming";
        :>> tasks = "understand compare predict";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D21> entryD21 : Digest
        about InterfaceBaseline::mandatory::technicalGraphics::quantities {
        :>> citation = "Richard L. Sites, Understanding Software Dynamics, 2022,
            ISBN 978-0-13-758973-9";
        :>> locator = "Section 5.8, pp. 74–75, figures 5.7 to 5.9";
        :>> observation = "A plot of block number against time looks almost
            straight across the full disk read. A closer view separates the
            initial wait from the transfer. A further enlargement resolves
            individual arrivals and a gap of about 1.5 milliseconds between two
            successive blocks.";
        :>> caution = "The recorded arrivals include effects of the observing
            software. Sites attributes the apparent bunching of the earliest
            points to the loop that checks for new data.";
        :>> application = "Keep an overview beside a magnified storage trace and
            mark the selected interval in both views. Give the reader the
            timestamps on either side of one pause, then ask for its duration.
            Identify the observation point before proposing a cause inside the
            device.";
        :>> related = "IF-FIG-03 IF-PLATE-03 IF-PLATE-06 IF-STORY-04";
        :>> subjects = "storage computer-systems embedded-systems";
        :>> tasks = "diagnose compare manipulate";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D22> entryD22 : Digest
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> citation = "Magnus Ekman, Learning Deep Learning: Theory and
            Practice of Neural Networks, Computer Vision, Natural Language
            Processing, and Transformers Using TensorFlow, Addison-Wesley,
            2022";
        :>> locator = "Chapter 9, pp. 246–247, figure 9-6";
        :>> observation = "Ekman draws one recurrent layer twice. A loop stands
            for feedback in the first view. In the second, inputs enter from
            below and each horizontal arrow conveys the state to the next time
            step. The text explains that every copy uses the same weights.";
        :>> caution = "The repeated boxes can suggest separate hardware or
            independent parameters. Neither the number of units in a layer nor
            their connectivity can be recovered from the box alone.";
        :>> application = "In a ripple-carry trace, give each stage its own
            index and label the horizontal axis in gate delays. Ask where the
            carry is after two delays with all four stages propagating. The
            reader should be able to locate the rise of C₁ and distinguish the
            stage number from the time of the event.";
        :>> related = "IF-PLATE-03 IF-PLATE-04 IF-STORY-03";
        :>> subjects = "digital-logic embedded-systems machine-learning";
        :>> tasks = "understand predict";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D23> entryD23 : Digest
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> citation = "John L. Hennessy and David A. Patterson, Computer
            Architecture: A Quantitative Approach, sixth edition, 2019";
        :>> locator = "Section 1.9, p. 51, worked comparison of floating-point
            improvements";
        :>> observation = "The authors compare a large speed increase for square
            roots with a smaller one for all floating-point operations. They put
            the original share of execution time into each calculation. The
            equations show how the broader change can win by a small margin even
            with the lower local speedup.";
        :>> caution = "The calculation assumes that the rest of the workload
            takes the same time after the change. A percentage measured after
            optimisation has a different denominator.";
        :>> application = "Suppose an image conversion takes 12 ms, including 8
            ms in one loop. Ask what happens if the loop runs twice as fast.
            Show the unchanged 4 ms alongside the new 4 ms and let the reader
            check the overall speedup of 12 / 8 = 1.5.";
        :>> related = "IF-STORY-04 IF-FIG-03 IF-PLATE-06";
        :>> subjects = "computer-systems algorithms programming
            embedded-systems";
        :>> tasks = "compare predict diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D24> entryD24 : Digest
        about InterfaceBaseline::mandatory::exposition::readerQuestion {
        :>> citation = "Brian Ward, How Linux Works: What Every Superuser Should
            Know, third edition, 2021";
        :>> locator = "Sections 9.15–9.15.3, pp. 244–245";
        :>> observation = "Ward follows a request for a host address from an
            application through a library to a name server and back. After the
            numbered sequence he opens two earlier choices to inspection. A
            local file may provide the answer, and a cache may satisfy a later
            request.";
        :>> caution = "The route depends on how the application asks and how the
            system is configured. A host address lookup and an explicit request
            for a DNS text record ask different questions.";
        :>> application = "In the sender exercise, place the requested name and
            record type beside the supplied DNS response. Ask whether looking up
            an address for post.example would establish its mail policy. Point
            to the TXT record and distinguish a saved answer from a fresh
            observation.";
        :>> related = "IF-STORY-01 IF-STORY-04 IF-MAIL-01";
        :>> subjects = "email-security networks computer-systems";
        :>> tasks = "understand diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D25> entryD25 : Digest
        about InterfaceBaseline::mandatory::figurePractice::attention {
        :>> citation = "Jeremy Kubica, Graph Algorithms the Fun Way: Powerful
            Algorithms Decoded, Not Oversimplified, first printing, 2025";
        :>> locator = "Ch. 7, pp. 100–102, figs. 7-8 and 7-9";
        :>> observation = "Kubica holds a directed graph still across ten
            panels. Each panel after the first draws the edge under
            consideration with a heavier stroke and repeats the predecessor and
            cost arrays beneath it. In panel (e) the algorithm examines an edge
            and leaves both arrays unchanged. The final figure shows why a later
            pass can still improve a cost.";
        :>> caution = "The order of edge visits affects these intermediate
            states. A trace of one pass can end with provisional values.";
        :>> application = "Keep the three carry circuits aligned while the
            reader changes the shared input. Mark the input that was tested and
            label each outgoing carry, including the two that stay fixed. Ask
            which output follows the input in both states.";
        :>> related = "IF-PLATE-02 IF-PLATE-03 IF-STORY-03";
        :>> subjects = "algorithms networks digital-logic";
        :>> tasks = "understand compare predict manipulate";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D26> entryD26 : Digest
        about InterfaceBaseline::mandatory::exposition::authorVoice {
        :>> citation = "Daniel Zingaro, Algorithmic Thinking: Learn Algorithms
            to Level up Your Coding Skills, 2nd ed., 2024";
        :>> locator = "Ch. 1, pp. 2–4, figs. 1-1 and 1-2";
        :>> observation = "Zingaro develops a test for matching six arms around
            a centre. The first diagram changes where the reader starts
            counting. The next keeps the circular arrangement and asks the
            reader to reverse direction. Each comparison adds one condition to
            the definition of a match.";
        :>> caution = "A matching example alone cannot exclude a rule that
            accepts too many pairs. Include a nearby case that fails the
            proposed test.";
        :>> application = "Ask whether two four-bit words represent the same
            number. Compare 0000 and 1000 as sign and magnitude, then keep both
            patterns in place and switch to two’s complement. The first reading
            gives two zeros, the second gives zero and −8.";
        :>> related = "IF-STORY-02 IF-STORY-03 IF-FIG-01 IF-PLATE-03";
        :>> subjects = "algorithms computer-arithmetic programming";
        :>> tasks = "understand compare predict";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D27> entryD27 : Digest
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> citation = "Robert C. Seacord, Effective C: An Introduction to
            Professional C Programming, 2nd ed., first printing, 2025";
        :>> locator = "Ch. 3, pp. 59–60, fig. 3-2 and the decoding immediately
            below it";
        :>> observation = "Seacord states the floating-point assumptions before
            drawing the two formats to a common bit scale. Separate dimensions
            give each field width and the total width. The worked calculation
            then connects the stored fraction to the significand that includes
            the leading bit.";
        :>> caution = "These C representations depend on the stated
            implementation assumptions. In this printing the last numerical
            equality on p. 60 disagrees with the fields, which decode to −5.5.";
        :>> application = "Check the binary32 example 0xC1540000 independently
            by multiplying −1.65625 by eight. Flip bit 23 and check that the
            unchanged significand now yields −26.5. Compare both values with the
            displayed equation and the text alternative.";
        :>> related = "IF-STORY-04 IF-PLATE-03 IF-PLATE-06";
        :>> subjects = "computer-arithmetic computer-systems programming";
        :>> tasks = "understand compare manipulate diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D28> entryD28 : Digest
        about InterfaceBaseline::mandatory::exposition::readerQuestion {
        :>> citation = "Nora Sandler, Writing a C Compiler: Build a Real
            Programming Language from Scratch, second printing, 2024";
        :>> locator = "Ch. 2, pp. 37–38, table 2-1 and listing 2-10";
        :>> observation = "Sandler pairs each expression tree with the
            instructions that compute its value. A constant needs no temporary
            result, then a single unary operation needs one. The nested case
            shows each inner result becoming the next operand. The following
            pseudocode explains how the same traversal both emits instructions
            and returns a value.";
        :>> caution = "This sequence describes the teaching compiler’s
            intermediate representation. An optimizing compiler may combine or
            remove operations.";
        :>> application = "Pair two C expressions that widen a byte count at
            different stages. Give both operands the value 65,536 and the type
            unsigned long on a target where that type has 32 value bits. Show
            where the product loses bit 32. Convert one operand to a 64-bit
            unsigned type first and mark the earliest value that differs.";
        :>> related = "IF-STORY-01 IF-STORY-04 IF-FIG-01 IF-PLATE-06";
        :>> subjects = "programming computer-systems computer-arithmetic";
        :>> tasks = "understand compare diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D29> entryD29 : Digest
        about InterfaceBaseline::mandatory::figurePractice::routing {
        :>> citation = "Charles Fox, Computer Architecture: From the Stone Age
            to the Quantum Age, first printing, 2024";
        :>> locator = "Chapter 7, pp. 168–169, figures 7-5 and 7-6";
        :>> observation = "Fox redraws a control circuit using matching names at
            separated wire ends. The reader can follow a decoder output to a
            multiplexer without tracing a long line past other components. The
            text demonstrates the convention by following one connection.";
        :>> caution = "The prose on p. 168 assigns the conditional paths to tick
            7, while their gates in figure 7-6 carry t2. Check every connection
            against the intended behaviour before treating two drawings as
            equivalent.";
        :>> application = "When a carry chain wraps on a narrow screen, label
            both ends of the interrupted path with its wire name and indicate
            direction. Follow C2 from the output of bit 1 to the input of bit 2
            and check that both ends show the same value at each step.";
        :>> related = "IF-PLATE-04 IF-PLATE-06 IF-FIG-13";
        :>> subjects = "digital-logic embedded-systems";
        :>> tasks = "understand compare diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D30> entryD30 : Digest
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> citation = "Matthew Justice, How Computers Really Work: A Hands-On
            Guide to the Inner Workings of the Machine, fourth printing, 2021";
        :>> locator = "Chapter 11, pp. 243 and 245, figures 11-11 to 11-13";
        :>> observation = "Successive rows show where a segment fits inside a
            packet and where that packet fits inside a frame. Paired arrows
            connect the boundaries of each payload to the row above. A final
            single row preserves the order of the headers and locates the
            application data within the frame.";
        :>> caution = "The bars illustrate containment. Their widths supply no
            byte counts, and one application message can span several
            segments.";
        :>> application = "For an email example, locate a few application bytes
            within a schematic of one transfer and then identify which layer
            supplies the port number. Explain the simplifying assumption if the
            drawing omits encryption or segmentation. Label the drawing as
            schematic wherever the widths could be mistaken for lengths.";
        :>> related = "IF-PLATE-03 IF-PLATE-04 IF-STORY-04";
        :>> subjects = "networks email-security";
        :>> tasks = "understand compare";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D31> entryD31 : Digest
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> citation = "Robert G. Plantz, Introduction to Computer Organization:
            ARM: An Under-the-Hood Look at Hardware and ARM A64 Assembly, ARM
            edition, 2025";
        :>> locator = "Chapter 7, p. 141, figure 7-12 and tables 7-5 and 7-6";
        :>> observation = "A counter diagram shows which transitions advance the
            count and which leave it unchanged. One table gives both choices for
            each current number. A second table separates the number into bits
            and enumerates every input combination, including the return from
            the highest count to zero.";
        :>> caution = "A transition table specifies the next stable state. It
            gives no propagation times for the signals that produce that
            state.";
        :>> application = "For a full adder, use the same ordering of A, B and
            carry-in in the controls and truth table. Let the reader change the
            carry-in and locate the new row. Check all eight combinations
            against A + B + carry-in = sum + 2 × carry-out.";
        :>> related = "IF-PLATE-03 IF-PLATE-06 IF-ADD-02";
        :>> subjects = "digital-logic";
        :>> tasks = "manipulate predict compare";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D32> entryD32 : Digest
        about InterfaceBaseline::mandatory::figurePractice::routing {
        :>> citation = "Jonathan E. Steinhart, The Secret Life of Programs:
            Understand Computers — Craft Better Code, fourth printing, 2019";
        :>> locator = "Chapter 3, p. 77, figures 3-14 and 3-15";
        :>> observation = "Two timing diagrams beneath a ripple counter show how
            the time available for settling changes with the input rate. Grey
            spans identify periods when a bit cannot yet be relied upon. A
            reader looking down a column can ask whether the complete word is
            valid at that instant.";
        :>> caution = "The counter stores state. Its timing example illustrates
            a sampling problem, while a combinational adder needs its own delay
            model to predict individual transitions.";
        :>> application = "In the adder trace, raise C0 with A = 1111 and B =
            0000. Stop at time 3 and again at time 8 to compare the transient 0
            | 1100 with the settled 1 | 0000. Repeat with A = 1011 and ask why
            twelve can now be the final result.";
        :>> related = "IF-PLATE-04 IF-STORY-03 IF-STORY-04";
        :>> subjects = "digital-logic computer-arithmetic";
        :>> tasks = "predict manipulate diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D33> entryD33 : Digest
        about InterfaceBaseline::mandatory::exposition::authorVoice {
        :>> citation = "Donald E. Knuth, The Art of Computer Programming, vol.
            1, Fundamental Algorithms, 3rd ed., 1997, digital release 2013";
        :>> locator = "§1.1, pp. 2–4, Algorithm E and fig. 1";
        :>> observation = "Knuth gives each step a short identifier and repeats
            it in the flow chart. The test has two labelled exits. The
            accompanying discussion distinguishes a test of equality from an
            assignment and follows the old value of a variable through two
            ordered updates.";
        :>> caution = "One box can contain several assignments. An arrow between
            boxes leaves their internal order unspecified unless the text
            supplies it.";
        :>> application = "In a two-sample history, ask which value survives
            when a new sample arrives. Start with 4 followed by 9 and append 12.
            Label the two assignments and show why overwriting the newest slot
            before copying it leaves two copies of 12 instead of 9 followed by
            12.";
        :>> related = "IF-STORY-02 IF-STORY-03 IF-PLATE-04";
        :>> subjects = "algorithms programming embedded-systems";
        :>> tasks = "understand predict diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D34> entryD34 : Digest
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> citation = "Jon Krohn with Grant Beyleveld and Aglaé Bassens, Deep
            Learning Illustrated: A Visual, Interactive Guide to Artificial
            Intelligence, Addison-Wesley, 2020";
        :>> locator = "Chapter 6, pp. 93–94, figures 6.9 and 6.10";
        :>> observation = "Each plot places a smooth activation curve over a
            step and labels the curve directly. The authors invite readers to
            try inputs near zero and far from it. The midpoint of the vertical
            frame changes meaning between the plots, from a sigmoid output of
            one half to a hyperbolic tangent output of zero.";
        :>> caution = "The two panels give different numerical ranges the same
            height. Apparent slopes in the drawings alone cannot establish the
            ratio of rates of change.";
        :>> application = "Let a reader set one shared input and predict both
            outputs at zero. Plot both functions against the same vertical scale
            from −1 to 1 and show the values 0.5 and 0 beside their names. Give
            the curves distinct stroke patterns so that the labels remain easy
            to follow in print.";
        :>> related = "IF-PLATE-03 IF-REC-04 IF-STORY-03 IF-COL-04";
        :>> subjects = "machine-learning mathematics";
        :>> tasks = "compare predict manipulate";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D35> entryD35 : Digest
        about InterfaceBaseline::mandatory::figurePractice::readerTask {
        :>> citation = "W. Richard Stevens, UNIX Network Programming:
            Interprocess Communications, vol. 2, 2nd ed., Prentice Hall PTR,
            1999";
        :>> locator = "§1.3, pp. 6–7, Figs. 1.2–1.3";
        :>> observation = "Stevens first classifies objects by the event that
            ends their lifetime, then gives a table of examples. A named pipe
            (FIFO) provides the surprise. Its name can remain in the filesystem
            after the last close has discarded the queued data.";
        :>> caution = "A label such as persistent is ambiguous until the author
            identifies both the object and the event it must survive. Some
            entries also depend on the implementation.";
        :>> application = "Ask what a later reader can recover after all users
            close a named pipe. Separate the name from the buffered bytes in a
            before-and-after table, then explain why finding the same name gives
            no evidence that the bytes survived.";
        :>> related = "IF-PLATE-01 IF-STORY-02 IF-STORY-04";
        :>> subjects = "computer-systems storage programming";
        :>> tasks = "understand compare predict";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D36> entryD36 : Digest
        about InterfaceBaseline::mandatory::exposition::reasoning {
        :>> citation = "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest
            and Clifford Stein, Introduction to Algorithms, 4th ed., 2022";
        :>> locator = "§2.1, fig. 2.2 and the accompanying proof of the
            insertion sort loop invariant";
        :>> observation = "The insertion sort trace marks the incoming key and
            the prefix already in order. The caption connects the movements to
            specific lines of pseudocode. The proof adds a crucial condition to
            the visible order of the prefix. It must contain the same elements
            that originally occupied those positions.";
        :>> caution = "A single sequence can illustrate a preserved property. A
            general argument must also establish it initially, preserve it
            through a step and connect it to the result at termination.";
        :>> application = "Pause the addition of seven and one with no incoming
            carry after the three low columns. The three written zeros account
            for none of the eight, and the outgoing carry accounts for all of
            it. At each boundary check that the written low bits plus the
            weighted carry equal the sum of the two low parts of the operands.";
        :>> related = "IF-STORY-03 IF-FIG-02 IF-PLATE-06";
        :>> subjects = "algorithms digital-logic computer-arithmetic";
        :>> tasks = "understand predict diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D37> entryD37 : Digest
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> citation = "Brian W. Kernighan and Dennis M. Ritchie, The C
            Programming Language, 2nd ed., 1988";
        :>> locator = "§5.3, Pointers and Arrays, diagrams of the first three
            element addresses, pp. 87–89 in the retypeset copy";
        :>> observation = "Kernighan and Ritchie draw a pointer variable in its
            own box beside an array. The second drawing retains the original
            arrow and adds two labelled offsets into the same row. An offset
            expression can therefore designate another element while the stored
            pointer still designates the first.";
        :>> caution = "These cells represent elements. The diagram gives neither
            the size of a pointer nor the byte distance between adjacent
            elements.";
        :>> application = "Draw an array of long with an element index above
            each cell and a byte offset below. Compare LP64 and LLP64 with
            eight-bit bytes. A pointer advanced by one element moves eight bytes
            in the first model and four in the second, even though both models
            use 64-bit pointers.";
        :>> related = "IF-STORY-04 IF-FIG-03 IF-PLATE-03 IF-PLATE-04";
        :>> subjects = "programming computer-systems";
        :>> tasks = "understand compare predict";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D38> entryD38 : Digest
        about InterfaceBaseline::mandatory::technicalGraphics::dataFidelity {
        :>> citation = "Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep
            Learning, MIT Press, 2016";
        :>> locator = "Section 6.1, pp. 168–170, figure 6.1 and equations
            6.7–6.10";
        :>> observation = "The authors place the desired XOR result at each
            input coordinate. A second panel contains only three visible
            positions because two inputs map to the same hidden representation.
            The matrix calculation keeps all four rows, so a reader can check
            exactly which cases coincide.";
        :>> caution = "A plot of distinct positions loses multiplicity. Counting
            marks alone gives the wrong number of input cases.";
        :>> application = "In a half-adder explanation, keep the four
            truth-table rows alongside the three possible totals. Let readers
            select either 01 or 10 and follow the same sum and carry back to the
            two different inputs. Preserve both rows in the text alternative.";
        :>> related = "IF-FIG-02 IF-ACC-11 IF-PLATE-06";
        :>> subjects = "machine-learning digital-logic algorithms";
        :>> tasks = "understand compare manipulate";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D39> entryD39 : Digest
        about InterfaceBaseline::mandatory::technicalGraphics::representation {
        :>> citation = "Jay Wengrow, A Common-Sense Guide to Data Structures and
            Algorithms in Python: Level Up Your Core Programming Skills, vol. 1,
            P1.0, December 2023 and vol. 2, P1.0, September 2025";
        :>> locator = "Vol. 1, ch. 2, pp. 28–29, binary search. Vol. 2, ch. 4,
            pp. 92–94, least recently used cache";
        :>> observation = "In the binary search sequence Wengrow keeps the array
            in place, reveals probed cells and marks which cells can be
            excluded. The cache sequence withholds future requests and shows
            just the history available at each decision. Both drawings separate
            the facts an algorithm can use now from information the reader might
            otherwise see in advance.";
        :>> caution = "An unexamined cell still has a value. Removing a
            candidate from consideration differs from evicting an item from
            storage.";
        :>> application = "Give a two-slot cache the requests A, B, A and then
            C. Pause after the second A and ask which entry leaves next under
            least recent use. Keep both slots fixed, show when each was last
            used and name B in the worked answer.";
        :>> related = "IF-FIG-01 IF-PLATE-03 IF-PLATE-07 IF-STORY-03";
        :>> subjects = "algorithms computer-systems storage programming";
        :>> tasks = "understand predict manipulate";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D40> entryD40 : Digest
        about InterfaceBaseline::mandatory::figurePractice::canonicalData {
        :>> citation = "Paolo Perrotta, Programming Machine Learning: From
            Coding to Deep Learning, The Pragmatic Bookshelf, 2020, version
            P2.0, March 2021";
        :>> locator = "Chapter 2, pp. 22–23, How Wrong Are We? and the
            unnumbered plot on p. 23";
        :>> observation = "Perrotta fixes one input and traces the prediction
            and the observation back to the vertical scale. The highlighted gap
            gives the size of one discrepancy. The calculation gives it a sign,
            then squares each discrepancy before averaging so that opposite
            errors cannot cancel.";
        :>> caution = "A length alone has no sign. Squaring removes direction
            and changes the unit, which matters when interpreting an average.";
        :>> application = "For binary32 rounding to nearest with ties to even,
            start at 16,777,216 and try adding 1 and 3 independently. Subtract
            the exact sum from each stored result to get −1 and +1. Ask why the
            mean signed error is zero when both results differ from the exact
            sums by one.";
        :>> related = "IF-PLATE-06 IF-STORY-03 IF-FIG-03";
        :>> subjects = "machine-learning computer-arithmetic mathematics";
        :>> tasks = "understand compare diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D41> entryD41 : Digest
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> citation = "Elecia White, Making Embedded Systems: Design Patterns
            for Great Software, 2nd ed., 2024";
        :>> locator = "Chapter 5, pp. 136–137, Fig. 5-5, especially panel C";
        :>> observation = "White pairs register operations with a running
            display in binary and hexadecimal. The text explains that a read can
            clear a status register. The final row in the example of that
            behaviour retains a set bit in the binary display while the
            hexadecimal value is zero.";
        :>> caution = "Those two representations disagree in the examined
            release. The device manual determines which bits a real read clears
            and the value the caller receives.";
        :>> application = "In a model where reading clears every flag, start
            with bit 3 set. Display the returned byte as 0x08 and the remaining
            register as 0x00. Generate each pair of binary and hexadecimal
            labels from its own value and check the second read independently.";
        :>> related = "IF-STORY-04 IF-FIG-02 IF-PLATE-06";
        :>> subjects = "embedded-systems computer-systems computer-arithmetic
            programming";
        :>> tasks = "compare predict manipulate diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D42> entryD42 : Digest
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> citation = "Christian Benvenuti, Understanding Linux Network
            Internals, 1st ed., O’Reilly Media, 2006";
        :>> locator = "Chapter 2, pp. 26–27, Fig. 2-2";
        :>> observation = "A small structure on the left points into a single
            buffer on the right. Two arrows bound the allocation and two bound
            the occupied region inside it. Naming the spare room at each end
            explains where a header can fit while the payload stays in place.";
        :>> caution = "The drawing describes a particular implementation and
            concentrates on contiguous storage. Additional fragments would break
            an inference from this span to the length of the whole packet.";
        :>> application = "For a 16-byte teaching buffer, begin with data in
            bytes 4 through 11. Prepend two bytes and ask which boundaries
            moved. Check that the displayed occupied span grows from eight to
            ten bytes while capacity stays at 16.";
        :>> related = "IF-PLATE-03 IF-PLATE-04 IF-PLATE-06 IF-STORY-04";
        :>> subjects = "computer-systems storage programming networks";
        :>> tasks = "understand predict manipulate";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D43> entryD43 : Digest
        about InterfaceBaseline::mandatory::readingExperience::continuity {
        :>> citation = "Wendell Odom, CCNA 200-301 Official Cert Guide, vol. 1,
            with contributions by David Hucaby, Cisco Press, 2020";
        :>> locator = "Chapter 1, pp. 30–31, Fig. 1-15 and Table 1-5";
        :>> observation = "An icon beside the encapsulation diagram marks it for
            later review. The closing table lists the diagram by number,
            describes what it explains and gives the page. A reader can look up
            a concept even after forgetting which illustration introduced it.";
        :>> caution = "A review index helps readers return to evidence. Its
            presence alone provides no measure of how well a reader can apply
            the idea.";
        :>> application = "End a long example with a question linking back to
            its decisive figure, such as which field supplied the domain under
            discussion. Verify that the fragment reaches a labelled example and
            that the surrounding explanation still answers the question with
            scripts disabled.";
        :>> related = "IF-READ-05 IF-PLATE-01 IF-STORY-01";
        :>> subjects = "networks email-security internet-history";
        :>> tasks = "understand diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D44> entryD44 : Digest
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> citation = "James W. Grenning, Test-Driven Development for Embedded
            C, P1.0 printing, 2011";
        :>> locator = "Chapter 7, pp. 137–138, Figs. 7.3 and 7.4";
        :>> observation = "The first diagram distinguishes calls from the
            component under test and the test’s own dependencies on other
            components. Dashed arrows show how far the test reaches into the
            system. In the second diagram, test doubles stand in for the
            immediate collaborators, removing the lower layer of indirect
            dependencies from the test.";
        :>> caution = "The smaller graph describes the scope of a unit test. It
            provides no evidence about how well a double models a real device.";
        :>> application = "Show the same parser connected first to a device and
            then to a source of fixed test bytes. Keep the parser in place,
            distinguish the test’s setup connection with a labelled dashed line
            and identify the device behaviour that still needs an integration
            test.";
        :>> related = "IF-PLATE-03 IF-PLATE-04 IF-STORY-04";
        :>> subjects = "programming embedded-systems computer-systems";
        :>> tasks = "compare diagnose understand";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D45> entryD45 : Digest
        about InterfaceBaseline::mandatory::exposition::reasoning {
        :>> citation = "Dan Margalit and Joseph Rabinoff, Interactive Linear
            Algebra, master version (3 June 2019)";
        :>> locator = "Section 2.1.3, pp. 35–37";
        :>> observation = "Two examples invite readers to vary the coefficients
            of a pair of vectors. One pair spans the plane. With the second
            pair, scaling either vector and adding the results always gives a
            point on the same line. The fixed drawings and the argument about
            collinearity explain why two controls can offer only one direction
            of movement.";
        :>> caution = "Trying many slider settings cannot establish which points
            are unreachable. The argument must explain the restriction for every
            allowable input.";
        :>> application = "Ask what changes when bit 31 of 0x80000000 is
            cleared. Compare the unsigned reading with the binary32 reading,
            then set bit 31 of 0x3F800000. Explain from the field values why the
            first change takes binary32 from negative to positive zero while the
            second takes it from +1 to −1.";
        :>> related = "IF-STORY-03 IF-STORY-04 IF-PLATE-01 IF-PLATE-06";
        :>> subjects = "mathematics computer-arithmetic digital-logic algorithms
            machine-learning";
        :>> tasks = "predict manipulate compare";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D46> entryD46 : Digest
        about InterfaceBaseline::mandatory::palette::independentCues {
        :>> citation = "National Information Standards Organization, Scientific
            and Technical Reports – Preparation, Presentation, and Preservation,
            ANSI/NISO Z39.18-2005 (R2010), © 2005 NISO";
        :>> locator = "§§6.2.1–6.2.3.1, pp. 30–33, especially Fig. 7";
        :>> observation = "The standard places a technical figure near the
            passage that needs it and proposes an internal link when the two
            appear on different screens. Its example of a monochrome chart
            groups six bars per directorate. Each group supports a rough
            comparison, but several fills look alike and there is no graduated
            scale for reading the values.";
        :>> caution = "Removing chromatic colour can leave a key ambiguous. An
            ordered set of bars can convey a ranking while leaving the magnitude
            uncertain.";
        :>> application = "In a comparison of data models, print the width
            beside each type and keep the rows aligned. Ask a reader of the
            grayscale proof to find the widths of long in LLP64 and LP64 and
            give both values in bits without referring to a colour key.";
        :>> related = "IF-COL-04 IF-FIG-03 IF-PLATE-03 IF-ACC-11";
        :>> subjects = "*";
        :>> tasks = "understand compare";
        :>> standing = "verified";
        :>> address =
            "https://groups.niso.org/higherlogic/ws/public/download/12038/Z39_18_2005_R2010.pdf/latest";
    }

    metadata <D47> entryD47 : Digest
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> citation = "Joint Committee for Guides in Metrology, Working Group
            1, Evaluation of measurement data — Guide to the expression of
            uncertainty in measurement, JCGM 100:2008, first edition, corrected
            2010";
        :>> locator = "§§7.2.2–7.2.6, pp. 25–26";
        :>> observation = "In the mass example, the same estimate can be
            accompanied by a combined standard uncertainty or by an expanded
            uncertainty. The latter example identifies a coverage factor and
            explains the estimated confidence level. In the resistance example
            the last decimal place of the reported estimate follows the
            precision of the uncertainty.";
        :>> caution = "The symbol ± alone leaves the reader guessing what
            interval is intended. Rounding a displayed result too early also
            changes calculations that reuse it.";
        :>> application = "Keep the adder timing example in gate delays. If a
            later article compares it with measured delays in nanoseconds,
            identify the two transitions that bound the measurement and explain
            what the reported uncertainty covers. Keep unrounded values for the
            calculation.";
        :>> related = "IF-STORY-04 IF-FIG-03 IF-PLATE-06";
        :>> subjects = "digital-logic computer-systems embedded-systems networks
            storage";
        :>> tasks = "understand compare predict";
        :>> standing = "verified";
        :>> address =
            "https://www.bipm.org/documents/20126/2071204/JCGM_100_2008_E.pdf";
    }

    metadata <D48> entryD48 : Digest
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> citation = "IEEE Publishing Operations, IEEE Editorial Style Manual
            for Authors, updated 29 July 2024";
        :>> locator = "pp. 13–14, in-text references and citations of figures
            and tables";
        :>> observation = "The manual gives one bibliography entry to a work
            cited in several places. At each use, a locator distinguishes the
            relevant equation, figure, section or page. In a caption with
            several panels the identifying letter precedes its explanation.";
        :>> caution = "IEEE numbers depend on the article’s reading order. A
            link to an entire edition can survive a reflow yet still leave the
            reader searching for the particular rule.";
        :>> application = "For the C image-size example, cite the N1570 draft
            once and point to §§6.5.5 and 6.3.1.8 when deciding the common
            arithmetic type. Point to §6.2.5 paragraph 9 where the 32-bit
            unsigned product wraps. The two locators let a reader check each
            inference independently.";
        :>> related = "IF-STORY-04 IF-ACC-03 IF-PLATE-02";
        :>> subjects = "*";
        :>> tasks = "understand diagnose";
        :>> standing = "verified";
        :>> address =
            "https://journals.ieeeauthorcenter.ieee.org/wp-content/uploads/sites/7/IEEE-Editorial-Style-Manual-for-Authors.pdf";
    }

    metadata <D49> entryD49 : Digest
        about InterfaceBaseline::mandatory::exposition::authorVoice {
        :>> citation = "Aerospace, Security and Defence Industries Association
            of Europe, ASD-STE100 Simplified Technical English, Standard for
            Technical Documentation, Issue 9, 15 January 2025";
        :>> locator = "Part 1, §1, rules 1.1–1.3 and 1.11, pp. 1-1-1 to 1-1-4.
            About STE, How does STE work? and FAQ, Tools and training.";
        :>> observation = "The writing rules distinguish the meanings and
            grammatical roles of common words from the names and actions
            specific to a field. The word test illustrates why the distinction
            matters. A familiar word can name an examination or direct someone
            to perform one. The standard restricts its use to the noun.";
        :>> caution = "Both public pages changed since the October 2026 reading.
            The dated Issue 9 text confirms the distinction. A rule for
            controlled maintenance instructions need not dictate the voice of a
            personal article.";
        :>> application = "Keep carry as the name of the signal and distinguish
            carry in from carry out at each stage. In a worked step, ask the
            reader to follow the carry wire. Reserve overflow for the separate
            question of whether the signed result fits.";
        :>> related = "IF-STORY-02 IF-PLATE-03 IF-ED-07";
        :>> subjects = "*";
        :>> tasks = "understand diagnose";
        :>> standing = "changed";
        :>> address = "https://doi.org/10.5281/zenodo.23666006
            https://asd-ste100.org/about_STE.html
            https://asd-ste100.org/STE_faq.html";
    }

    metadata <D50> entryD50 : Digest
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> citation = "International Organization for Standardization, ISO
            11898-1:2024, Road vehicles — Controller area network (CAN) — Part
            1: Data link layer and physical coding sublayer, 3rd ed., May 2024";
        :>> locator = "§7.3.2, pp. 52–54, Figs. 32 and 33";
        :>> observation = "The standard locates the sample point at the end of
            the first phase segment. Figure 32 labels time quanta for the
            nominal and data phases separately and marks the sampling instant
            with an arrow. Figure 33 relates the timing at two nodes by tracing
            the intervening delays.";
        :>> caution = "The location of the sample point within the sequence of
            segments is specified. A ratio inferred from the illustrated widths
            alone cannot determine a controller configuration.";
        :>> application = "Suppose a bit lasts ten equal quanta and the first
            phase segment ends after eight. Mark the sample at the boundary
            after the eighth quantum and label the resulting 80% position as an
            example. Check the marker against the segment count after
            resizing.";
        :>> related = "IF-STORY-04 IF-FIG-03 IF-PLATE-06";
        :>> subjects = "networks embedded-systems digital-logic";
        :>> tasks = "understand predict manipulate";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D51> entryD51 : Digest
        about InterfaceBaseline::mandatory::exposition::reasoning {
        :>> citation = "AUTOSAR, Timing Analysis and Design, Foundation,
            Document ID 645, release R25-11, 2025";
        :>> locator = "§2.3.1, pp. 35–36, Fig. 2.4";
        :>> observation = "The upper lane shows the interval from reading inputs
            to publishing outputs. The lower lane separates the processor’s
            active and suspended intervals. The computation finishes before the
            publication marker, leaving a visible gap in which the result exists
            but remains unavailable to the next component.";
        :>> caution = "This behaviour depends on the logical execution time
            model and its rules for publishing buffered data. Other systems can
            expose a result as soon as computation ends.";
        :>> application = "Suppose a calculation finishes 3 ms after release and
            the result becomes visible at 5 ms. Ask which value a consumer sees
            at 4 ms, then move completion to 2 ms while holding publication
            fixed. Carry the same event names into the printed trace so the
            reader can recover the answer without playback.";
        :>> related = "IF-STORY-03 IF-STORY-04 IF-PLATE-03 IF-ACC-11";
        :>> subjects = "embedded-systems computer-systems programming";
        :>> tasks = "compare predict manipulate";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D52> entryD52 : Digest
        about InterfaceBaseline::mandatory::technicalGraphics::dataFidelity {
        :>> citation = "David Freedman, Robert Pisani and Roger Purves,
            Statistics, fourth edition, W. W. Norton, 2007";
        :>> locator = "Chapter 3, pp. 36–37, figures 3 and 4";
        :>> observation = "The authors first draw income intervals with each
            height equal to the share of families in that interval. This gives
            wide intervals extra area. Two small calculations lead to a
            corrected histogram whose height is the share per unit of income, so
            the area recovers the share of families.";
        :>> caution = "Grouping loses detail within each interval. A flat block
            across a wide interval gives no evidence that observations really
            are evenly spaced inside it.";
        :>> application = "Suppose two latency bins, 0–1 ms and 1–5 ms, each
            contain half the requests. Use heights of 50 and 12.5 percent per
            millisecond. Have readers multiply each height by its width to check
            that the areas agree and together account for every request.";
        :>> related = "IF-FIG-02 IF-FIG-03 IF-FIG-10 IF-PLATE-06";
        :>> subjects = "networks storage computer-systems mathematics";
        :>> tasks = "understand compare diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D53> entryD53 : Digest
        about InterfaceBaseline::mandatory::exposition::readerQuestion {
        :>> citation = "Gregor Hohpe, The Software Architect Elevator:
            Redefining the Architect’s Role in the Digital Enterprise, first
            edition, second release, O’Reilly Media, 2020";
        :>> locator = "Chapter 19, pp. 154–155, figures 19-1 and 19-2";
        :>> observation = "A monitoring diagram ends at an alert. Hohpe asks
            what the system is meant to achieve, then adds the person who acts
            on the alert and traces the repair back to the system. The extended
            diagram makes it possible to ask how much of an outage is spent
            detecting the fault and how much is spent fixing it.";
        :>> caution = "The return path identifies where time might be spent.
            Estimating the benefit of faster detection still requires
            measurements of both intervals.";
        :>> application = "Follow the C example through multiplication,
            assignment and a second run after widening one operand. At 65,536
            rows and 65,536 bytes per row, show why widening the destination
            alone still leaves zero after a 32-bit unsigned product. Ask the
            reader to identify the first operation whose result changes in the
            second run.";
        :>> related = "IF-STORY-01 IF-STORY-03 IF-PLATE-01";
        :>> subjects = "computer-systems programming embedded-systems networks";
        :>> tasks = "understand diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D54> entryD54 : Digest
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> citation = "Ondrej Burkacky, Johannes Deichmann and Jan Paul Stein,
            Automotive software and electronics 2030: Mapping the sector’s
            future landscape, McKinsey & Company, July 2019";
        :>> locator = "Section 1.2, pp. 13–14, exhibit 3 and its discussion";
        :>> observation = "Three vehicle profiles occupy parallel columns with
            component categories in the same rows. Within each cell, paired bars
            and printed values compare two forecast years. The following page
            explains each profile in column order and relates the estimated
            changes to assumptions about production and cost.";
        :>> caution = "The estimates reflect a forecast made in 2019. The
            exhibit also switches from bar length to circle size for totals, so
            the reader must change how they judge magnitude.";
        :>> application = "For ILP32, LP64 and LLP64, keep each type on the same
            row and give each column an explicit model name. Use the same scale
            for bit widths throughout. Ask readers to find the two models with
            64-bit pointers and then compare the widths of long in those
            columns.";
        :>> related = "IF-PLATE-03 IF-FIG-03 IF-STORY-04";
        :>> subjects = "computer-systems programming embedded-systems";
        :>> tasks = "compare understand";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D55> entryD55 : Digest
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> citation = "James M. Anderson, Nidhi Kalra, Karlyn D. Stanley, Paul
            Sorensen, Constantine Samaras and Oluwatobi A. Oluwatola, Autonomous
            Vehicle Technology: A Guide for Policymakers, revised edition, RAND
            Corporation, RR-443-2, 2016";
        :>> locator = "Preface, p. iv, and p. 69, note 8";
        :>> observation = "The preface identifies the earlier account that
            needed correction and points to its exact footnote. The revised note
            separates a policy announcement from its reversal before
            implementation. The authors explain that the correction left their
            findings unchanged.";
        :>> caution = "The authors’ assessment of the correction applies to this
            revision. A later reader still needs the corrected passage to judge
            whether a particular claim depends on it.";
        :>> application = "For a correction to the RFC article, identify the
            file edition and link directly to the affected example. If a
            transcription confused the printed pair ^L with a form-feed byte,
            rerun both counts and state which figures or conclusions change.
            Keep the existing article and example addresses available.";
        :>> related = "IF-STORY-04 IF-READ-05 IF-PLATE-06";
        :>> subjects = "internet-history networks email-security";
        :>> tasks = "understand diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D56> entryD56 : Digest
        about InterfaceBaseline::mandatory::readingExperience::frontPage {
        :>> citation = "Karen McGrane, Stratégie de contenu mobile, French
            adaptation by Charles Robert, Eyrolles (2013)";
        :>> locator = "Figures 3.1–3.5, pp. 48–53, figure 6.8, p. 124 and
            figures 6.15–6.16, pp. 133–135";
        :>> observation = "A radio story travels with two deliberately written
            summaries. A player can choose a shorter account while an article
            page carries the full text. McGrane contrasts this flexibility with
            shrinking a graphic until its labels blur and cropping a chart so
            that its steepest rise disappears.";
        :>> caution = "A shorter version may omit detail only if the reader can
            still answer the intended question. A crop can change the answer
            even when every remaining label is clear.";
        :>> application = "Write an index description that names the puzzle
            independently of the opening paragraph. At 320 CSS pixels, check
            whether the carry trace still shows the final transition and the
            time it occurred. If a wide diagram must split, repeat the time
            reference and provide the full sequence as text or a table.";
        :>> related = "IF-READ-01 IF-ACC-08 IF-ACC-11 IF-PLATE-05 IF-FIG-02";
        :>> subjects = "*";
        :>> tasks = "*";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D57> entryD57 : Digest
        about InterfaceBaseline::mandatory::accessibleUse::linkPurpose {
        :>> citation = "Amélie Boucher, Ergonomie web. Pour des sites web
            efficaces, second edition, Eyrolles (2009)";
        :>> locator = "Chapter 5, pp. 155–156, 185–186 and 189, figures 5–93,
            5–139 and 5–146 to 5–148";
        :>> observation = "A link gains meaning when its wording identifies what
            the reader can do next. In a failed submission, a reload returns the
            reader to the top and leaves the explanation below the visible area,
            making the action look successful. In a second form the date format
            disappears as the reader types, just when a correction may require
            that information.";
        :>> caution = "The screenshots illustrate failure modes of particular
            forms. A viewport size from that edition cannot predict whether
            feedback will be visible after reflow or announced by a screen
            reader.";
        :>> application = "Enter seven hexadecimal digits in the binary32
            inspector. Verify that the message requests eight digits and
            identifies the display as the previous word. Correct the input by
            keyboard and check that the error clears and the fields reflect the
            accepted value.";
        :>> related = "IF-ACC-03 IF-ACC-04 IF-LAY-07 IF-PLATE-07 IF-QA-03";
        :>> subjects = "*";
        :>> tasks = "manipulate diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D58> entryD58 : Digest
        about InterfaceBaseline::mandatory::accessibleUse::figureAlternatives {
        :>> citation = "Linda B. Nilson and Ludwika A. Goodson, Online Teaching
            at Its Best: Merging Instructional Design with Teaching and Learning
            Research, first edition, Jossey-Bass (2018)";
        :>> locator = "Chapter 7, exhibits 7.3–7.7, pp. 173–176 and video
            guidance, p. 186";
        :>> observation = "A verbal geometry problem identifies the two
            triangles, their measurements and the unknown height. It gives
            enough information to work the problem while leaving the calculation
            to the learner. In a chart converted to a table, an empty bar
            becomes an explicit zero. The authors also call for synchronizing
            narration and captions with the action they describe.";
        :>> caution = "A textual solution can spoil an exercise. A summary that
            omits a zero or an unchanged state can make the same exercise
            impossible to solve.";
        :>> application = "For the carry exercise, identify bit order, initial
            operands, incoming carry and the required stopping position in text.
            Check that the outgoing carry at each bit, including each zero, is
            available without colour. Keep the worked answer separate so the
            reader can make a prediction first.";
        :>> related = "IF-ACC-10 IF-ACC-11 IF-STORY-03 IF-PLATE-06 IF-COL-04";
        :>> subjects = "*";
        :>> tasks = "understand predict manipulate diagnose";
        :>> standing = "verified";
        :>> address = "print";
    }

    metadata <D59> entryD59 : Digest
        about InterfaceBaseline::mandatory::exposition::reasoning {
        :>> citation = "Larry L. Peterson and Bruce S. Davie, Computer Networks:
            A Systems Approach, 7th edition, 7.0-dev, © Larry L. Peterson and
            Bruce S. Davie 2026, with earlier content © Elsevier 2012, CC BY
            4.0";
        :>> locator = "Commit 6a3a26c02a9188134d0d84c9bb8c92ad46049fd1,
            §§12.4.1–12.4.3, reliable/window.rst lines 25–107 and 228–249,
            figure fig-tcp-fc";
        :>> observation = "The sender and receiver occupy two adjacent panels. A
            gap in the receive buffer separates the first missing byte from the
            furthest byte received. The authors initially treat buffer positions
            as sequence numbers and set wraparound aside. Later subsections
            restore the buffer limit and the finite sequence space separately.";
        :>> caution = "The left-to-right order in the drawing relies on a local
            simplification. Reusing it across a wrap boundary would reverse the
            apparent order of some bytes.";
        :>> application = "For a stream beginning at byte 1, show bytes 1, 2 and
            4 as received. Ask which byte is needed next and why the application
            must wait before reading byte 4. Fill the gap and move the next
            expected position from 3 to 5 while keeping byte 4 in place.";
        :>> related = "IF-STORY-03 IF-STORY-04 IF-PLATE-03";
        :>> subjects = "networks computer-systems";
        :>> tasks = "understand predict diagnose";
        :>> standing = "verified";
        :>> address =
            "https://github.com/SystemsApproach/7E/blob/6a3a26c02a9188134d0d84c9bb8c92ad46049fd1/reliable/window.rst#L25-L249";
    }

    metadata <D60> entryD60 : Digest
        about InterfaceBaseline::mandatory::exposition::reasoning {
        :>> citation = "Dan Margalit and Joseph Rabinoff, Interactive Linear
            Algebra, master version, 3 June 2019, Georgia Institute of
            Technology, Span of vectors demonstrations";
        :>> locator = "§2.1.3, pp. 35–37, both two-vector demonstrations,
            spans.html lines 77–95, 171–181 and 468–514";
        :>> observation = "Both links load the same program with different
            starting vectors. Two coefficients drive the drawing and the
            displayed equation. With (1, 2) and (1, 0) the mathematical span is
            the plane. With (2, 2) and (−1, −1) each sum has equal
            coordinates.";
        :>> caution = "The sliders sample a bounded set in steps of 0.1. Their
            range cannot establish the full span. The linked parameters and
            update code were checked independently of browser execution.";
        :>> application = "Hold the starting vectors fixed and ask whether the
            point (1, 0) is reachable in each panel. Coefficients 0 and 1 work
            in the first. In the second, both coordinates equal twice the first
            coefficient minus the second, so moving either slider preserves
            their equality.";
        :>> related = "IF-STORY-03 IF-PLATE-06 IF-PLATE-07";
        :>> subjects = "mathematics machine-learning";
        :>> tasks = "predict manipulate compare";
        :>> standing = "verified";
        :>> address =
            "https://textbooks.math.gatech.edu/ila/demos/spans.html?v1=1,2&v2=1,0&range=5&captions=combo
            https://textbooks.math.gatech.edu/ila/demos/spans.html?v1=2,2&v2=-1,-1&range=5&captions=combo&grid=disabled";
    }

    metadata <D61> entryD61 : Digest
        about InterfaceBaseline::mandatory::palette::foundation {
        :>> citation = "Cosima Piepenbrock, Susanne Mayr and Axel Buchner,
            Positive Display Polarity Is Particularly Advantageous for Small
            Character Sizes: Implications for Display Design, Human Factors
            56(5), 2014, pp. 942–951, doi 10.1177/0018720813515509";
        :>> locator = "Author abstract, Method, Results and Conclusion";
        :>> observation = "Participants proofread passages in black on white or
            white on black at four sizes from 8 to 14 points. They performed
            better with dark letters on a light ground. The gap widened as
            characters grew smaller. The authors propose higher display
            luminance as a possible explanation.";
        :>> caution = "The abstract reports a proofreading task with two extreme
            colour pairs. It establishes neither a CSS size threshold nor a
            ranking of reading comfort for the two Interface themes.";
        :>> application = "Compare the smallest exponent, bit index and minus
            sign on the same display in both themes. Ask readers to locate a
            deliberately changed digit in matched private proofs. Record
            detection errors separately from their stated preference.";
        :>> related = "IF-COL-01 IF-TYP-07 IF-PLATE-05 IF-QA-09";
        :>> subjects = "*";
        :>> tasks = "*";
        :>> standing = "verified";
        :>> address = "https://pubmed.ncbi.nlm.nih.gov/25141597/";
    }

    metadata <D62> entryD62 : Digest
        about InterfaceBaseline::mandatory::palette::readerPriority {
        :>> citation = "W3C CSS Working Group, CSS Color Adjustment Module Level
            1, Candidate Recommendation Snapshot, 16 December 2025";
        :>> locator = "§§2.1, 3, 3.1 and 3.2";
        :>> observation = "An element can declare which colour schemes suit its
            native controls. A reader can also impose a palette in which the
            browser replaces authored colours and suppresses shadows. A focus
            ring drawn entirely with a shadow can consequently disappear even if
            its original colour had ample contrast.";
        :>> caution = "Declaring a scheme leaves the author responsible for
            custom marks. A forced palette may reflect an individual preference
            for low contrast.";
        :>> application = "Check that a native selector and its surrounding
            panel change scheme together. With forced colours active, move focus
            between two bit controls and verify that the selected value and
            current keyboard position remain distinguishable by shape or text.";
        :>> related = "IF-COL-05 IF-ACC-05 IF-ACC-07 IF-QA-03";
        :>> subjects = "*";
        :>> tasks = "*";
        :>> standing = "verified";
        :>> address =
            "https://www.w3.org/TR/2025/CR-css-color-adjust-1-20251216/";
    }

    metadata <D63> entryD63 : Digest
        about InterfaceBaseline::mandatory::contrast::allText {
        :>> citation = "W3C Accessibility Guidelines Working Group,
            Understanding WCAG 2.2, Contrast (Enhanced), updated 16 November
            2026";
        :>> locator = "SC 1.4.6, Level AAA, criterion and Intent, threshold and
            font smoothing notes";
        :>> observation = "The enhanced criterion sets 7:1 for ordinary text and
            permits 4.5:1 for large text, with specified exceptions. A ratio
            immediately below a threshold fails even if rounding would display a
            passing value. Thin strokes can look faint despite sufficient
            contrast in the specified colours.";
        :>> caution = "Interface independently requires 7:1 for all informative
            text at every size. Satisfying this project threshold alone
            establishes no general WCAG conformance level.";
        :>> application = "Measure the caption on the figure surface and a
            changed digit on its highlighted surface in each theme. Resolve the
            composited backing, compare the unrounded ratio and inspect the
            final strokes separately from the numerical test.";
        :>> related = "IF-CON-01 IF-CON-04 IF-CON-05 IF-ACC-01";
        :>> subjects = "*";
        :>> tasks = "*";
        :>> standing = "verified";
        :>> address =
            "https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html";
    }

    metadata <D64> entryD64 : Digest
        about InterfaceBaseline::mandatory::contrast::nonText {
        :>> citation = "W3C Accessibility Guidelines Working Group,
            Understanding WCAG 2.2, Non-text Contrast, updated 16 November
            2026";
        :>> locator = "SC 1.4.11, Level AA, User Interface Components, Adjacent
            colors and Relationship with Focus Visible";
        :>> observation = "The necessary cue determines which pair of colours to
            compare at 3:1. A slider thumb may need to stand out against the
            track inside a control, while an outer focus ring may need to stand
            out against the page. Two successive states do not automatically
            form an adjacent pair.";
        :>> caution = "A compliant boundary can still leave a reader unable to
            tell what changed if the distinction relies on hue alone.";
        :>> application = "Trace the active time cursor across both levels of a
            waveform. Identify which adjacent surfaces must reveal its position,
            test each necessary edge, then check whether the time label still
            identifies the selected tick in grayscale.";
        :>> related = "IF-CON-02 IF-CON-03 IF-CON-04 IF-COL-04";
        :>> subjects = "*";
        :>> tasks = "compare manipulate diagnose predict";
        :>> standing = "verified";
        :>> address =
            "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html";
    }

    metadata <D65> entryD65 : Digest
        about InterfaceBaseline::mandatory::accessibleUse::reflow {
        :>> citation = "W3C Accessibility Guidelines Working Group,
            Understanding WCAG 2.2, Reflow, updated 4 October 2026";
        :>> locator = "SC 1.4.10, Level AA, notes 1 and 2 and Intent";
        :>> observation = "A 1280 CSS pixel viewport at 400% zoom illustrates
            the effective width of 320 CSS pixels used for a vertically
            scrolling page. A table whose relationships depend on two dimensions
            can require local scrolling. Text within each cell still needs to
            reflow where its meaning permits.";
        :>> caution = "An exception for a spatial relationship applies only to
            the portion that needs it. Testing a narrow viewport alone leaves
            enlargement and spacing overrides unexamined.";
        :>> application = "Read a timing diagram at 320 CSS pixels, then open
            its wire table. Confirm that the caption, time selector and
            explanation remain reachable without moving the whole page sideways.
            Check enlarged text and reader spacing as separate conditions.";
        :>> related = "IF-ACC-08 IF-ACC-09 IF-QA-04 IF-QA-05 IF-QA-06";
        :>> subjects = "*";
        :>> tasks = "*";
        :>> standing = "verified";
        :>> address = "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html";
    }

    metadata <D66> entryD66 : Digest
        about InterfaceBaseline::mandatory::accessibleUse::linkPurpose {
        :>> citation = "W3C Web Accessibility Initiative, ARIA Authoring
            Practices Guide, Button Pattern, consulted 20 December 2026";
        :>> locator = "About This Pattern, Keyboard Interaction, WAI-ARIA Roles,
            States, and Properties";
        :>> observation = "A two-state button can retain its name and expose
            pressed state. A command that changes its label to describe the next
            action has different semantics. Space and Enter activate a focused
            button, with subsequent focus determined by whether the action
            changes the reader’s context.";
        :>> caution = "This pattern covers buttons. A range input and a group of
            exclusive choices each require their own interaction checks.";
        :>> application = "Toggle Dark mode and verify its stable accessible
            name and updated pressed state. Advance a trace with Next using each
            activation key separately. Check for one transition per activation
            and visible focus on the command while the nearby result changes.";
        :>> related = "IF-ACC-03 IF-ACC-04 IF-ACC-05 IF-PLATE-07";
        :>> subjects = "*";
        :>> tasks = "manipulate predict diagnose";
        :>> standing = "verified";
        :>> address = "https://www.w3.org/WAI/ARIA/apg/patterns/button/";
    }

    metadata <D67> entryD67 : Digest
        about InterfaceBaseline::mandatory::accessibleUse::figureAlternatives {
        :>> citation = "W3C Education and Outreach Working Group, Shawn Lawton
            Henry (ed.), Making Audio and Video Media Accessible, Transcripts,
            updated 17 September 2024";
        :>> locator = "Making Transcripts More Useful, Where to Put Transcripts,
            Example Descriptive Transcript from Caption Files";
        :>> observation = "The worked example combines speech and descriptions
            of the visible scene into a sequence of paired passages. One
            interval contains an action and no sound. A speech-only account
            would omit that event, while a descriptive transcript keeps its
            place in the sequence.";
        :>> caution = "A transcript can preserve a sequence of events without
            offering the reader control of a running experiment. The media
            example supplies a design analogy for a live trace.";
        :>> application = "For a carry trace, pair each model time with the
            wires that changed and the resulting word. Include intervals with no
            transition where the delay matters. Check that a reader using the
            printed table can locate the last change and explain the result.";
        :>> related = "IF-ACC-10 IF-ACC-11 IF-STORY-03 IF-PLATE-06";
        :>> subjects = "*";
        :>> tasks = "understand predict compare";
        :>> standing = "verified";
        :>> address = "https://www.w3.org/WAI/media/av/transcripts/";
    }

    metadata <D68> entryD68 : Digest
        about InterfaceBaseline::mandatory::palette::foundation {
        :>> citation = "W3C CSS Working Group, Media Queries Level 5, Working
            Draft, 19 February 2026";
        :>> locator = "§§12.1, 12.3–12.5, user preference media features";
        :>> observation = "The draft separates preferences for less motion,
            contrast and light or dark presentation. A contrast preference can
            indicate a request for less contrast or a custom palette. Its
            example of a dark display and light paper shows how a preference can
            also depend on the medium.";
        :>> caution = "This working draft describes signals that browsers can
            expose. A dark preference alone conveys no individual contrast or
            motion preference, and support varies by feature.";
        :>> application = "Exercise a dark screen with reduced motion, then
            print the same worked case. Retain the ordered values and manual
            stepping when motion is reduced. Inspect the paper proof
            independently for missing marks, especially light traces that
            previously depended on a dark backing.";
        :>> related = "IF-COL-01 IF-COL-05 IF-LAY-01 IF-LAY-08 IF-ACC-07";
        :>> subjects = "*";
        :>> tasks = "*";
        :>> standing = "verified";
        :>> address = "https://www.w3.org/TR/2026/WD-mediaqueries-5-20260219/";
    }

    metadata <D69> entryD69 : Digest
        about InterfaceBaseline::mandatory::storageCapacity::discrepancy {
        :>> citation = "National Institute of Standards and Technology, Prefixes
            for binary multiples, web reference on IEC 60027-2, Amendment 2
            (1999)";
        :>> locator = "Binary prefix table, examples comparing SI units and
            publication history";
        :>> observation = "NIST puts each binary factor beside the decimal power
            that inspired its name. It distinguishes the approval of the
            prefixes in December 1998 from the publication of the amendment in
            January 1999. The extra letter in TiB changes the divisor from ten
            to the twelfth power to two to the fortieth.";
        :>> caution = "A prefix specifies a scale. A product label alone cannot
            establish which divisor a particular utility used, or how much space
            formatting consumed.";
        :>> application = "Keep 8,000,000,000,000 bytes visible above the
            readings for the same drive. Ask which quotient must be smaller
            before dividing. Check that the two readings are 8 TB and
            approximately 7.2760 TiB, with rounding confined to the displayed
            result.";
        :>> related = "IF-CAP-01 IF-CAP-02 IF-CAP-03 IF-PLATE-06";
        :>> subjects = "storage";
        :>> tasks = "compare predict understand";
        :>> standing = "verified";
        :>> address = "https://physics.nist.gov/cuu/Units/binary.html";
    }

    metadata <D70> entryD70 : Digest
        about InterfaceBaseline::mandatory::plainTextRfcs::plainText {
        :>> citation = "Jon Postel and Joyce Reynolds, Instructions to RFC
            Authors, RFC 2223, October 1997";
        :>> locator = "§3a, ASCII Format Rules, p. 5, and the first page
            boundary of the plain-text edition";
        :>> observation = "The instructions allow 58 lines per page and 72
            characters per line, including running matter. A form feed occupies
            a separate line. The prescribed line ending has two bytes, while the
            text copy distributed by the RFC Editor uses a single line feed at
            the first page boundary.";
        :>> caution = "This is a historical instruction for preparing
            manuscripts. A rendered HTML page cannot establish which bytes a
            downloaded file contains.";
        :>> application = "Align the character view with the three bytes 0A 0C
            0A after the first page number. Ask the reader to count the
            control characters and then follow the hex readings to identify
            0C. Keep FF and 0C together in one row. The editor can depict
            this one byte with two printable characters.";
        :>> related = "IF-RFC-01 IF-RFC-02 IF-STORY-04 IF-PLATE-06";
        :>> subjects = "internet-history";
        :>> tasks = "understand compare diagnose";
        :>> standing = "verified";
        :>> address = "https://www.rfc-editor.org/rfc/rfc2223.html#section-3";
    }

    metadata <D71> entryD71 : Digest
        about InterfaceBaseline::mandatory::digitalAddition::rippleCarry {
        :>> citation = "Chris Terman, MIT 6.004 Computation Structures, Spring
            2017, Design Tradeoffs";
        :>> locator = "§8.1, annotated slides on ripple-carry latency and
            carry-select addition";
        :>> observation = "The lecture selects operands that make the low carry
            affect every higher stage. To estimate when the highest sum bit
            settles, it counts the intermediate carry paths and then the last
            sum path. Computing two possible upper sums in parallel trades
            additional logic for a shorter wait.";
        :>> caution = "The gate delays and loads belong to the chosen
            implementation. Counting full adders alone gives no measured time
            for a physical device.";
        :>> application = "Hold the four-bit operands at 1111 and 0000, then
            raise the carry input after the other signals settle. Under the
            article’s unit gate delays, ask when the last sum changes and when
            the final carry changes. Mark ticks 7 and 8 separately so the reader
            can test both predictions.";
        :>> related = "IF-ADD-03 IF-ADD-04 IF-PLATE-04 IF-STORY-03";
        :>> subjects = "digital-logic";
        :>> tasks = "predict compare manipulate understand";
        :>> standing = "verified";
        :>> address =
            "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c8/c8s1/";
    }

    metadata <D72> entryD72 : Digest
        about InterfaceBaseline::mandatory::numberRepresentation::floatingPoint {
        :>> citation = "Sun Microsystems, Numerical Computation Guide,
            806-3568-10, revision A, May 2000";
        :>> locator = "Chapter 2, Single Format, figure 2-1 and tables 2-2 and
            2-3";
        :>> observation = "The field diagram gives the stored positions. The
            decoding table explains why an exponent field of zero changes the
            leading bit of a nonzero finite significand. A second table places
            the largest positive subnormal and smallest positive normal at
            adjacent hexadecimal words.";
        :>> caution = "The decimal values printed for the two boundary cases are
            rounded. Subtracting those printed values can obscure the exact
            spacing.";
        :>> application = "In the binary32 inspector, decode 007FFFFF and then
            00800000. Keep the implicit leading bit outside the strip of 32
            stored bits and ask why the scale exponent remains −126. The exact
            difference is one step of size 2⁻¹⁴⁹.";
        :>> related = "IF-NUM-05 IF-NUM-06 IF-PLATE-06";
        :>> subjects = "computer-arithmetic";
        :>> tasks = "understand compare predict manipulate diagnose";
        :>> standing = "verified";
        :>> address =
            "https://docs.oracle.com/cd/E19957-01/806-3568/ncg_math.html#344";
    }

    metadata <D73> entryD73 : Digest
        about InterfaceBaseline::mandatory::programmingModels::threeModels {
        :>> citation = "Microsoft, Abstract Data Models, Windows application
            development documentation, updated 25 March 2022";
        :>> locator = "ILP32 and LLP64 comparison and discussion of shared data,
            paragraphs 1–5";
        :>> observation = "The Windows transition from ILP32 to LLP64 widens
            pointers while preserving the 32-bit widths of int and long.
            Microsoft relates that choice to the cost of porting software that
            shares data through files, networks or mapped memory.";
        :>> caution = "An unchanged long width does not guarantee identical
            structure layout. Pointer members and alignment can still change the
            size and offsets.";
        :>> application = "Draw one block per eight-bit byte on the same scale
            for both targets. Before selecting LLP64, predict which rows widen.
            Verify that the pointer grows from four blocks to eight while long
            retains four, then check the separate layout example for padding.";
        :>> related = "IF-ABI-01 IF-ABI-04 IF-PLATE-03";
        :>> subjects = "computer-systems";
        :>> tasks = "understand compare predict diagnose";
        :>> standing = "verified";
        :>> address =
            "https://learn.microsoft.com/en-us/windows/win32/winprog64/abstract-data-models";
    }

    metadata <D74> entryD74 : Digest
        about InterfaceBaseline::mandatory::senderInvestigation::readerGuide {
        :>> citation = "Pete Resnick, editor, Internet Message Format, RFC 5322,
            October 2008";
        :>> locator = "§3.6.2, Originator Fields, pp. 22–23";
        :>> observation = "The From field names the author or authors, while
            Sender identifies the agent responsible for transmission when
            separately specified. Reply-To suggests a destination for replies.
            In its absence, replies normally go to the author addresses unless
            the person replying chooses otherwise.";
        :>> caution = "These field definitions describe the roles claimed in a
            message. They cannot establish who controls a mailbox or who may
            receive personal information.";
        :>> application = "In the fictional reservation example, place the
            author and suggested reply destination on separate labelled rows.
            Cover the second address and ask which field would explain the mail
            program’s proposal. Have the reader distinguish that explanation
            from the decision to share the visitor list.";
        :>> related = "IF-MAIL-01 IF-MAIL-02 IF-STORY-04";
        :>> subjects = "email-security";
        :>> tasks = "understand compare diagnose";
        :>> standing = "verified";
        :>> address =
            "https://www.rfc-editor.org/rfc/rfc5322.html#section-3.6.2";
    }

    metadata <D75> entryD75 : Digest
        about InterfaceBaseline::mandatory::softwareQuality::missedEdit {
        :>> citation = "Nancy G. Leveson and Clark S. Turner, An Investigation
            of the Therac-25 Accidents, IEEE Computer 26(7), July 1993, pp.
            18–41";
        :>> locator = "MIT reprint, Part I, double-pass design and Fig. 1.
            Part II, The software problem, Fig. 3 and continuation in Part III.
            Compare The Yakima software problem, Fig. 4.";
        :>> observation = "The design folds the path of the electrons to
            reduce the space required for acceleration. In the Tyler
            reconstruction two consumers consult mode information at
            different times. Preparation could retain earlier parameters while
            the mechanism selecting the beam path followed the edit. An edit
            test ceased to be effective during setup and an earlier indication
            of completed entry could persist.";
        :>> caution = "The authors identify gaps in the manufacturer’s
            explanation. The pseudocode is a reconstruction. A different setup
            check failed in January 1987. The first three initiating faults
            remain uncertain.";
        :>> application = "Keep the operator’s correction fixed. Trace what
            each consumer had already read and what each still had to check.
            Mark the assumptions in the displayed sequence.";
        :>> related = "IF-SWQ-03 IF-SWQ-01 IF-SWQ-02 IF-STORY-04";
        :>> subjects = "accident-analysis";
        :>> tasks = "understand diagnose predict";
        :>> standing = "verified";
        :>> address =
            "https://web.mit.edu/6.033/2004/wwwdocs/papers/Therac_1.html
            https://web.mit.edu/6.033/2004/wwwdocs/papers/Therac_2.html
            https://web.mit.edu/6.033/2004/wwwdocs/papers/Therac_3.html";
    }

    metadata <D76> entryD76 : Digest
        about InterfaceBaseline::mandatory::softwareQuality::caseHistory {
        :>> citation = "AECL Medical, device reports filed with the US Food and
            Drug Administration, M122113 and M136585";
        :>> locator = "Event descriptions in the reports received 14 April 1986
            and 28 February 1987. See also the latter report’s closeout.";
        :>> observation = "The April report describes missed keyboard commands
            and an excessive exposure of unknown total dose. The later report
            records activation in the field-light position on 17 January 1987
            and proposed changes to software and hardware protection.";
        :>> caution = "The manufacturer supplied these accounts. The first
            report’s mode label does not identify the radiation reaching the
            patient. The filing dates differ from the dates of the events.";
        :>> application = "Use separate marks for an event, its report and a
            proposed corrective action. Check whether a second account draws on
            the same submission before counting it as corroboration.";
        :>> related = "IF-SWQ-01 IF-SWQ-02 IF-SWQ-03 IF-STORY-04";
        :>> subjects = "accident-analysis";
        :>> tasks = "understand compare diagnose";
        :>> standing = "verified";
        :>> address =
            "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfmdr/Detail.CFM?ID=596838
            https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfmdr/Detail.CFM?ID=580810";
    }

    metadata <D77> entryD77 : Digest
        about InterfaceBaseline::mandatory::softwareQuality::caseHistory {
        :>> citation = "UNSCEAR 2008 Report, volume II, corrected Annex C,
            Radiation exposures in accidents";
        :>> locator = "Section V.C, paragraphs 113–114, printed p. 15. Table 6,
            printed p. 35. Reference N2, printed p. 42.";
        :>> observation = "The annex describes six injured patients and
            attributes two deaths to the 1986 Texas overdoses. Its table
            records the later Yakima patient’s death from oesophageal
            carcinoma.";
        :>> caution = "Accounts differ about the contribution of the 1987
            overdose to that patient’s death. The summary cannot establish the
            software path taken in each incident.";
        :>> application = "Count the reported exposures separately from deaths
            attributed to the exposures. Identify the specific patients and
            period covered by each claim without disclosing names.";
        :>> related = "IF-SWQ-01 IF-STORY-04";
        :>> subjects = "accident-analysis";
        :>> tasks = "understand compare";
        :>> standing = "verified";
        :>> address =
            "https://www.unscear.org/unscear/uploads/documents/publications/UNSCEAR_2008_Annex-C-CORR.pdf#page=23";
    }

    metadata <D78> entryD78 : Digest
        about InterfaceBaseline::mandatory::softwareQuality::torqueSnapshot {
        :>> citation = "ISO/IEC JTC 1/SC 22/WG14, N1570, C11 committee draft,
            April 2011";
        :>> locator = "§5.1.2.4 paragraphs 11 and 25–26, §7.17.3 paragraph 6
            and §7.26.4 on mutex operations";
        :>> observation = "Conflicting actions in different threads with at
            least one non-atomic action and no happens-before relation
            constitute a data race with undefined behaviour. Sequentially
            consistent atomic operations share a total order. Two successive
            atomic loads can observe different updates. Unlocking a mutex
            synchronises with a subsequent acquisition of that mutex.";
        :>> caution = "The six orders follow from the example’s two operations
            per thread, their fixed order and the chosen atomic semantics. The
            draft supplies neither a target scheduler nor probabilities.";
        :>> application = "Give each field its origin as well as its value.
            Compare a mixed pair whose clamped result looks plausible with a
            pair from one complete publication. Trace the same copy under
            mutual exclusion.";
        :>> related = "IF-SWQ-05 IF-SWQ-04 IF-SWQ-06 IF-PLATE-06";
        :>> subjects = "concurrency";
        :>> tasks = "understand compare manipulate predict diagnose";
        :>> standing = "verified";
        :>> address =
            "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf#page=38";
    }

    metadata <D79> entryD79 : Digest
        about InterfaceBaseline::mandatory::softwareQuality::executionBoundary {
        :>> citation = "AUTOSAR Classic Platform R24-11, Specification of RTE
            Software, document 84";
        :>> locator = "ExclusiveArea, p. 201, SWS_Rte_03500 and SWS_Rte_03515";
        :>> observation = "An exclusive area can cover a whole runnable or
            selected operations within it. The consistency guarantee applies to
            accesses by runnables marked with the same area. An application can
            use the generated entry and exit interfaces.";
        :>> caution = "The abstract area alone does not identify the generated
            protection mechanism. A separate access outside its coverage needs
            its own argument.";
        :>> application = "Trace a write and a copy across the component
            boundary. Name the area enclosing each set of internal accesses.
            Inspect the runnable mapping and the generated configuration before
            assigning a resource.";
        :>> related = "IF-SWQ-08 IF-SWQ-06 IF-STORY-04";
        :>> subjects = "real-time";
        :>> tasks = "understand compare diagnose";
        :>> standing = "verified";
        :>> address =
            "https://www.autosar.org/fileadmin/standards/R24-11/CP/AUTOSAR_CP_SWS_RTE.pdf#page=201";
    }

    metadata <D80> entryD80 : Digest
        about InterfaceBaseline::mandatory::softwareQuality::executionBoundary {
        :>> citation = "AUTOSAR Classic Platform R24-11, Specification of
            Operating System, document 34";
        :>> locator = "GetResource discussion and scheduler resource
            requirements, p. 105, including SWS_Os_00853";
        :>> observation = "Task priorities are local to a core. A resource
            ceiling on one core cannot exclude a task running on another. The
            scheduler resource affects scheduling on the core that holds it.";
        :>> caution = "The conclusion is specific to these resources. An
            argument based on a single processor needs review if the configured
            execution context changes.";
        :>> application = "Place a core label beside each task. Move one task
            across the boundary in a design review and locate the first step
            that can no longer rely on local priority.";
        :>> related = "IF-SWQ-08 IF-SWQ-07 IF-SWQ-06";
        :>> subjects = "real-time";
        :>> tasks = "understand compare diagnose";
        :>> standing = "verified";
        :>> address =
            "https://www.autosar.org/fileadmin/standards/R24-11/CP/AUTOSAR_CP_SWS_OS.pdf#page=105";
    }

    metadata <D81> entryD81 : Digest
        about InterfaceBaseline::mandatory::softwareQuality::taskTiming {
        :>> citation = "OSEK/VDX, Operating System Specification 2.2.3";
        :>> locator = "§§8.5–8.6, pp. 31–32, priority ceiling and interrupt
            extension";
        :>> observation = "The configuration assigns a ceiling to each
            resource. A task acquiring a resource takes its ceiling if that
            exceeds the current priority. Releasing the resource restores the
            earlier priority. Interrupt use brings additional priority
            constraints.";
        :>> caution = "An early priority boost changes who can preempt the
            holder. The critical section still takes time. One schedule cannot
            establish the worst response time.";
        :>> application = "Keep the deadlines and job arrivals visible. Mark
            resource acquisition separately from the first attempted use by a
            higher-priority task. Compare their effect on the medium-priority
            task.";
        :>> related = "IF-SWQ-07 IF-SWQ-08 IF-PLATE-03";
        :>> subjects = "real-time";
        :>> tasks = "understand compare predict manipulate";
        :>> standing = "verified";
        :>> address =
            "https://www.osek-vdx.org/mirror/os223.pdf#page=31
            https://chenweixiang.github.io/docs/Operating_System_Specification.pdf#page=31";
    }

    metadata <D82> entryD82 : Digest
        about InterfaceBaseline::mandatory::softwareQuality::releaseEvidence {
        :>> citation = "ISO 26262-6:2018 and ISO 26262-8:2018, Road vehicles —
            Functional safety";
        :>> locator = "BS ISO adoptions, second editions. Part 6,
            §§7.4.2–3 and Table 3, pp. 11–12, §§10.4.2–3, pp. 25–26,
            informative §D.2.4, p. 45.
            Part 8, §§9.4.2.2, 9.4.2.4 and 9.4.3.2–3, pp. 20–21.";
        :>> observation = "Part 6 connects the architecture to software
            safety requirements and treats scheduling and shared resources as
            design concerns. Integration checks can examine timing on the
            target. Annex D discusses message ordering and sequence numbers.
            Part 8 ties test evidence to a version and configuration, ordered
            inputs, expected timing and pass criteria. It recommends involving
            a different person in review and verification.";
        :>> caution = "The links give public summaries. The cited clauses
            were checked in the full texts. These automotive standards
            postdate the accidents. The exercise cannot establish an integrity
            level or compliance.";
        :>> application = "Ask which executable and configuration produced the
            cited result, which requirement it checks and what changed
            afterwards. Keep historical interpretation separate from the modern
            exercise.";
        :>> related = "IF-SWQ-10 IF-SWQ-09 IF-STORY-04";
        :>> subjects = "software-assurance";
        :>> tasks = "understand compare diagnose";
        :>> standing = "verified";
        :>> address =
            "https://www.iso.org/standard/68388.html
            https://www.iso.org/standard/68390.html";
    }

    metadata <D83> entryD83 : Digest
        about InterfaceBaseline::mandatory::softwareQuality::releaseEvidence {
        :>> citation = "VDA Working Group 13, Automotive SPICE Process
            Reference Model and Process Assessment Model, version 4.0, 29
            November 2023";
        :>> locator = "§§4.4.4–4.4.6, SWE.4 through SWE.6, pp. 51–57,
            especially SWE.6.BP4 Note 4. §4.8.3, SUP.9, pp. 83–84.";
        :>> observation = "The verification practices distinguish units,
            components and their integration, and the software requirements. A
            trace can connect the requirement, selected check and result in
            either direction while the contents still disagree. Problem
            resolution includes investigation and tracking to closure.";
        :>> caution = "Process assessment alone does not establish product
            safety. A test that covers one release purpose can miss evidence
            needed for another.";
        :>> application = "Read the result before looking at its requirement.
            Decide whether the test exercised a restart with a delayed reply.
            Record what must still be investigated and who will review the
            result.";
        :>> related = "IF-SWQ-10 IF-SWQ-09 IF-STORY-04";
        :>> subjects = "software-assurance";
        :>> tasks = "understand diagnose compare";
        :>> standing = "verified";
        :>> address =
            "https://vda-qmc.de/wp-content/uploads/2023/12/Automotive-SPICE-PAM-v40.pdf#page=57";
    }

    metadata <D84> entryD84 : Digest
        about InterfaceBaseline::mandatory::softwareQuality::currentCommand {
        :>> citation = "NASA Software Engineering Handbook, version D, SWE-134,
            Safety-Critical Software Design Requirements";
        :>> locator = "Section 1, NPR 7150.2D paragraph 3.7.3, items a–b, e and
            h–j";
        :>> observation = "NASA addresses initialisation and transitions,
            rejection of hazardous out-of-sequence commands, checking
            prerequisites, protection against a single software event and
            response time.";
        :>> caution = "These are NASA requirements within their own scope.
            Adapting the questions to a fictional vehicle supplies no
            automotive certification or universal safe output.";
        :>> application = "Offer a reply for an earlier command after the
            pending request has changed. Ask what must be confirmed after
            restart before the controller can rely on that reply or on physical
            feedback.";
        :>> related = "IF-SWQ-09 IF-SWQ-10 IF-STORY-04";
        :>> subjects = "software-assurance";
        :>> tasks = "understand predict diagnose manipulate";
        :>> standing = "verified";
        :>> address =
            "https://swehb.nasa.gov/spaces/SWEHBVD/pages/102695493/SWE-134%2B-%2BSafety-Critical%2BSoftware%2BDesign%2BRequirements";
    }
}
