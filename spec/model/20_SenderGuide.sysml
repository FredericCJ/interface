// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package SenderGuide {
    private import InterfaceSystem::*;

    requirement def SenderInvestigationRequirements {
        doc /* Illustrated practical guide to sender trust. */
        subject site : Interface;

        requirement <'IF-MAIL-01'> readerGuide : BlogRequirement {
            doc /*
             * Interface shall offer a detailed, illustrated guide to assessing the
             * trustworthiness of an email sender and its domain, with examples and practical
             * exercises.
             */
            attribute :>> sourceRefs = "U10 U13";
            require constraint {
                doc /*
                 * The reader can perform an investigation, interpret results
                 * and explain what remains uncertain before acting on a
                 * request. Connect each exercise to its evidence. Match the
                 * worked finding to the downloadable worksheet in four parts
                 * covering observation, verification, uncertainty and decision.
                 */
            }
        }

        requirement <'IF-MAIL-02'> identities : BlogRequirement {
            doc /*
             * The guide shall distinguish the receiver’s evidence about the sending IP,
             * greeting, envelope, visible From domain, signing domain and relevant
             * intermediaries.
             */
            attribute :>> sourceRefs = "U10";
            require constraint {
                doc /*
                 * Each check uses the identity and hop to which it applies. The analysis
                 * distinguishes a domain’s authentication from the identity or intentions of an
                 * individual.
                 */
            }
        }

        requirement <'IF-MAIL-03'> spfPolicy : BlogRequirement {
            doc /*
             * The guide shall teach how to check Sender Policy Framework using the observed
             * sending IP and the TXT policy of the SMTP envelope domain.
             */
            attribute :>> sourceRefs = "U10-SPF";
            require constraint {
                doc /*
                 * The example identifies the appropriate MAIL FROM identity, handles an empty
                 * return path, and explains ordered evaluation of ip4, ip6, include, a, mx, -all
                 * and ~all including pass, fail and softfail.
                 */
            }
        }

        requirement <'IF-MAIL-04'> dkimSignature : BlogRequirement {
            doc /*
             * The guide shall teach verification of DomainKeys Identified Mail using the
             * selector and signing domain and the public key at
             * <selector>._domainkey.<signing-domain>.
             */
            attribute :>> sourceRefs = "U10-DKIM";
            require constraint {
                doc /*
                 * Readers follow a TXT record or CNAME to the key and distinguish checking the
                 * canonicalised body hash from verifying the signed headers. Publication of a
                 * key alone cannot establish a pass.
                 */
            }
        }

        requirement <'IF-MAIL-05'> dmarcAlignment : BlogRequirement {
            doc /*
             * The guide shall teach how to inspect the TXT policy at
             * _dmarc.<visible-from-domain> and assess strict and relaxed alignment.
             */
            attribute :>> sourceRefs = "U10-DMARC U13";
            require constraint {
                doc /*
                 * A passing aligned SPF identity or at least one passing
                 * aligned DKIM signature suffices under an applicable policy.
                 * Examples distinguish authentication, alignment and requested
                 * failure disposition. Use Original as the named reference.
                 * Compare Vendor only first, then Subdomain under relaxed and
                 * strict alignment. Put the finding after the evidence and
                 * preserve this order on direct entry.
                 */
            }
        }

        requirement <'IF-MAIL-06'> arcChain : BlogRequirement {
            doc /*
             * The guide shall explain Authenticated Received Chain evidence across forwarders
             * and mailing lists.
             */
            attribute :>> sourceRefs = "U10-ARC";
            require constraint {
                doc /*
                 * An example identifies ARC-Seal, ARC-Message-Signature and
                 * ARC-Authentication-Results, the relevant selector._domainkey.domain TXT keys,
                 * chain validation and separate trust in intermediaries.
                 */
            }
        }

        requirement <'IF-MAIL-07'> brandIndicators : BlogRequirement {
            doc /*
             * The guide shall explain how to check Brand Indicators for Message Identification
             * at <selector>._bimi.<visible-from-domain>.
             */
            attribute :>> sourceRefs = "U10-BIMI";
            require constraint {
                doc /*
                 * The example examines the TXT assertion, DMARC enforcement, the eligible SVG
                 * mark and provider-specific VMC or CMC requirements. A displayed logo is
                 * insufficient evidence for a sensitive action.
                 */
            }
        }

        requirement <'IF-MAIL-08'> daneTransport : BlogRequirement {
            doc /*
             * The guide shall explain how DNS-based Authentication of Named Entities applies to
             * SMTP at the receiving mail host.
             */
            attribute :>> sourceRefs = "U10-DANE";
            require constraint {
                doc /*
                 * The check identifies the destination MX, secure DNSSEC path and TLSA record at
                 * _25._tcp.<mail-server-hostname>, then compares the appropriate certificate or
                 * key data using the record parameters.
                 */
            }
        }

        requirement <'IF-MAIL-09'> stsTransport : BlogRequirement {
            doc /*
             * The guide shall explain MTA-STS discovery, HTTPS policy inspection and TLS
             * delivery enforcement for the destination domain.
             */
            attribute :>> sourceRefs = "U10-STS";
            require constraint {
                doc /*
                 * An example checks TXT at _mta-sts.<domain> and
                 * https://mta-sts.<domain>/.well-known/mta-sts.txt, matches permitted MX names
                 * and distinguishes enforcement from testing and a particular past delivery.
                 */
            }
        }

        requirement <'IF-MAIL-10'> confirmedReverse : BlogRequirement {
            doc /*
             * The guide shall teach forward-confirmed reverse DNS for the sending IP.
             */
            attribute :>> sourceRefs = "U10-FCR";
            require constraint {
                doc /*
                 * Readers can query PTR under in-addr.arpa or ip6.arpa, resolve the returned
                 * name using A or AAAA and test for the identical IP among the results.
                 */
            }
        }

        requirement <'IF-MAIL-11'> smtpGreeting : BlogRequirement {
            doc /*
             * The guide shall teach inspection of the SMTP HELO or EHLO identity.
             */
            attribute :>> sourceRefs = "U10-HELO";
            require constraint {
                doc /*
                 * The example evaluates a fully qualified greeting hostname with A or AAAA and
                 * compares the result with the observed peer while accounting for permitted
                 * address literals.
                 */
            }
        }

        requirement <'IF-MAIL-12'> mailExchange : BlogRequirement {
            doc /*
             * The guide shall teach how to examine the mail exchange infrastructure of the
             * relevant sender, bounce or reply domain.
             */
            attribute :>> sourceRefs = "U10-MX";
            require constraint {
                doc /*
                 * The reader can resolve MX targets and distinguish an implicit address
                 * fallback, a null MX and a configured mail route. DNS alone does not
                 * demonstrate live reachability.
                 */
            }
        }

        requirement <'IF-MAIL-13'> reputation : BlogRequirement {
            doc /*
             * The guide shall teach DNSBL and RHSBL queries for IP addresses and domains using
             * the list operator’s conventions.
             */
            attribute :>> sourceRefs = "U10-BL";
            require constraint {
                doc /*
                 * Examples form reversed-address or ordinary-domain queries under a provider
                 * zone, interpret A and TXT results and distinguish a documented negative
                 * NXDOMAIN response from service or resolver errors.
                 */
            }
        }

        requirement <'IF-MAIL-14'> dnsIntegrity : BlogRequirement {
            doc /*
             * The guide shall explain DNSSEC protection of the DNS evidence used in the
             * investigation.
             */
            attribute :>> sourceRefs = "U10-SEC";
            require constraint {
                doc /*
                 * Readers can trace DS, DNSKEY and RRSIG validation from a root trust anchor to
                 * the requested records and distinguish authenticated records from insecure or
                 * failed validation.
                 */
            }
        }

        requirement <'IF-MAIL-15'> registration : BlogRequirement {
            doc /*
             * The guide shall teach how to investigate domain registration and publicly
             * available holder identity with WHOIS and RDAP services, including Who.is and ICANN
             * Lookup.
             */
            attribute :>> sourceRefs = "U10-REG U15";
            require constraint {
                doc /*
                 * The example distinguishes the registered name, dates,
                 * registrar, registry and registrant, including proxy services
                 * or redaction. Unavailable identity information remains
                 * unknown. Compare the From and Reply-To domains beside the
                 * disputed address and the three registration roles beside the
                 * lookup. Retain the worked record and the limits of the
                 * inference.
                 */
            }
        }

        requirement <'IF-MAIL-16'> regionalScope : BlogRequirement {
            doc /*
             * The guide shall describe the regional dimension of registration and direct readers
             * to the relevant authorities.
             */
            attribute :>> sourceRefs = "U10-REG";
            require constraint {
                doc /*
                 * The account distinguishes regional and international registrar services,
                 * country-code registry practices and the separate regional Internet registries
                 * responsible for IP address resources.
                 */
            }
        }
    }
}
