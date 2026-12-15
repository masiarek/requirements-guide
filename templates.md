# Requirements Lab workbook

Copy a section into your project. Replace brackets, preserve assigned IDs and link to the source of each fact. Use “unknown” for unresolved decisions and assign an owner.

## 1. Story and requirement

- US-[ID] — As [actor], I want [capability] so that [benefit].
- [Requirement ID, title, revision, parent ID]
- [Origin, category, owner, criticality, priority, work package]
- Given [conditions], when [event], [system] shall [observable response].
- [Inputs, units, limits, state changes, error behavior]
- [Rationale, assumptions, dependencies, risks, open questions]
- AC-[ID] — [measurable acceptance criterion and method]
- [Approval state, reviewer, date, revision history]

## 2. Traceability register

Use one row per link. Build both directions from these same rows.

| Source ID | Relationship | Target ID | Revision | Comment |
|---|---|---|---|---|
| [US] | motivates | [FR] | | |
| [FR] | specified in | [FSD section] | | |
| [FR] | constrained by | [SEC] | | |
| [FR] | designed in | [ADR or technical specification] | | |
| [FR] | implemented by | [module and revision] | | |
| [FR] | verified by | [TC] | | |
| [TC] | uses | [data] | | |
| [TC] | expects | [expected result] | | |
| [run] | executes | [TC] | | |
| [run] | produces | [evidence] | | |

## 3. Test specification and run record

- [Test ID, version, linked criteria, test level, actor, owner]
- Given [starting state, environment, data revision]
- When [steps]
- Then [expected output and final state, independently derived]
- [Positive control, negative case, boundary values]
- [Run ID, build, configuration items, script version, date, executor]
- [Actual result, status, evidence, defects, reviewer, retest]

Leave actual results empty until execution. Record blocked and unexecuted cases separately.

## 4. Acceptance plan

| Area | Decision or link |
|---|---|
| Strategy | [scope and audiences] |
| Objectives | [tasks users must accomplish] |
| Contractual aspects | [obligations and authorities] |
| Plan | [people, time, data, environment] |
| Criteria | [thresholds, blockers and exclusions] |
| Execution | [observations and evidence] |
| Completion | [decision, date, version and approver] |
| Monitoring | [issues, retests and outstanding risks] |
| Responsibilities | [author, executor, reviewer and authority] |
| Assurance | [independent review, residual risk and withdrawal conditions] |

## 5. Change request and architecture decision

- [CR ID, reason, affected baseline, proposed change]
- [Impacted requirements, modules, tests, data, risks and approvals]
- [ADR ID, context, alternatives, evidence, tradeoffs, decision and status]
- [Reconsideration trigger, reviewer, decision date, superseded IDs]

## 6. Instructions for an AI contributor

Read [scope, glossary, requirement IDs]. Identify inconsistencies before editing.
Preserve IDs and approved expected results. Document proposed changes separately.
Report affected links, assumptions, independent calculations, checks run and unresolved gaps.
Do not claim a passing test without execution evidence.
