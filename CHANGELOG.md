# Changelog

## 2027.1.2 - 2027-01-02

### Fixed

- Require pm 2026.11.23, because with older versions a command started through the SDK can wait forever ([pm-gantt-chart-minimum-pm](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-minimum-pm.toon))
- Every gantt command starts a second pm to read the items ([pm-gantt-chart-read-once](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-read-once.toon))

### Dependencies

- Bump pm-brand ([#376](https://github.com/unbraind/pm-gantt-chart/pull/376))

## 2027.1.1 - 2027-01-01

### Fixed

- Make the pm-gantt-chart README runnable from a fresh project ([pm-gantt-chart-readme-walk](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-readme-walk.toon))

### Dependencies

- Bump pm-brand ([#372](https://github.com/unbraind/pm-gantt-chart/pull/372))
- Bump jscpd ([#373](https://github.com/unbraind/pm-gantt-chart/pull/373))

## 2026.12.31 - 2026-12-31

### Removed

- Test or remove the code that merged coverage reported as covered ([pm-gantt-chart-hidden-coverage-gaps](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-hidden-coverage-gaps.toon))

### Other

- Run the Bun gate of CI Deep at quick depth ([pm-gantt-chart-quick-bun-gate](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-quick-bun-gate.toon))
- Keep README install commands working ([pm-gantt-chart-rfop](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-rfop.toon))

### Dependencies

- Bump pm-brand ([#369](https://github.com/unbraind/pm-gantt-chart/pull/369))
- Bump minimatch from 11.0.10 to 11.0.31 ([#366](https://github.com/unbraind/pm-gantt-chart/pull/366))

## 2026.12.30 - 2026-12-30

### Fixed

- The revert proofs run nowhere, and three of them no longer work ([pm-gantt-chart-stale-revert-proofs](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-stale-revert-proofs.toon))
- Work with pm 2026.12.29 ([pm-gantt-chart-pm-2026-12-29](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-pm-2026-12-29.toon))
- One item with a status of the project's own stops every chart ([pm-gantt-chart-own-status](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-own-status.toon))
- The chart is read with the first pm on the PATH instead of the running one ([pm-gantt-chart-running-pm](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-running-pm.toon))

### Dependencies

- Bump pm-brand ([#362](https://github.com/unbraind/pm-gantt-chart/pull/362))

## 2026.12.29 - 2026-12-29

### Other

- Adopt pm-cli 2026.11.23 host-aligned SDK behaviour ([pm-gantt-chart-sdk-1122](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-sdk-1122.toon)) (recorded late, declared release v2026.11.24)
- Delegate pending changelog drift checks to pm-changelog ([pm-gantt-chart-eup7](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-eup7.toon)) (recorded late, declared release v2026.11.27)
- Use the unbrained commit identity ([pm-gantt-chart-identity-unbrained](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-identity-unbrained.toon)) (recorded late, declared release v2026.11.20)

### Dependencies

- Bump the pm-toolchain group with 4 updates ([#357](https://github.com/unbraind/pm-gantt-chart/pull/357))

## 2026.12.28 - 2026-12-28

### Fixed

- A missing or unreadable file is reported without its option or its reason ([pm-gantt-chart-name-the-file](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-name-the-file.toon))

### Other

- Describe the declarations that the docstring check did not see ([pm-gantt-chart-docstrings-after-interfaces](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-docstrings-after-interfaces.toon))

## 2026.12.27 - 2026-12-27

### Dependencies

- Bump the pm-github-workflows group with 2 updates ([#351](https://github.com/unbraind/pm-gantt-chart/pull/351))

## 2026.12.26 - 2026-12-26

### Other

- Adopt the released reusable Daily Release caller ([pm-gantt-chart-release-caller-rollout](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-release-caller-rollout.toon))
- Recover releases whose heading day passed midnight UTC ([pm-gantt-chart-release-pin-1223](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-release-pin-1223.toon))

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#349](https://github.com/unbraind/pm-gantt-chart/pull/349))

## 2026.12.25 - 2026-12-25

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#346](https://github.com/unbraind/pm-gantt-chart/pull/346))

## 2026.12.24 - 2026-12-24

### Dependencies

- Bump pm-changelog ([#344](https://github.com/unbraind/pm-gantt-chart/pull/344))
- Bump the dependencies group across 1 directory with 2 updates ([#340](https://github.com/unbraind/pm-gantt-chart/pull/340))

## 2026.12.23 - 2026-12-23

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#342](https://github.com/unbraind/pm-gantt-chart/pull/342))
- Bump the codeql-action group across 1 directory with 2 updates ([#264](https://github.com/unbraind/pm-gantt-chart/pull/264))

## 2026.12.22 - 2026-12-22

### Closed

- Closed: Daily Release workflow is failing ([pm-gantt-chart-github-072477cd0a70-333](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-333.toon))

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#339](https://github.com/unbraind/pm-gantt-chart/pull/339))

## 2026.12.21 - 2026-12-21

### Fixed

- Adopt the tag-continuation release caller so a merged release can publish after main moves ([pm-gantt-chart-6che](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-6che.toon))

## 2026.12.20 - 2026-12-20

### Closed

- Closed: Daily Release workflow is failing ([pm-gantt-chart-github-072477cd0a70-327](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-327.toon))

### Dependencies

- Bump unbraind/pm-ops/.github/workflows/daily-release.yml ([#330](https://github.com/unbraind/pm-gantt-chart/pull/330))
- Bump the pm-github-workflows group with 2 updates ([#329](https://github.com/unbraind/pm-gantt-chart/pull/329))

## 2026.12.19 - 2026-12-19

### Fixed

- Keep changelog output-override fixtures passing on the 2026.12.12 toolchain bump ([pm-gantt-chart-github-072477cd0a70-313](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-313.toon))

### Dependencies

- Bump @babel/eslint-parser ([#324](https://github.com/unbraind/pm-gantt-chart/pull/324))

## 2026.12.18 - 2026-12-18

### Closed

- Closed: Daily Release workflow is failing ([pm-gantt-chart-github-072477cd0a70-315](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-315.toon))

## 2026.12.17 - 2026-12-17

No changes.

## 2026.12.16 - 2026-12-16

### Dependencies

- Bump the pm-toolchain group across 1 directory with 4 updates ([#310](https://github.com/unbraind/pm-gantt-chart/pull/310))

## 2026.12.15 - 2026-12-15

### Dependencies

- Bump eslint ([#311](https://github.com/unbraind/pm-gantt-chart/pull/311))

## 2026.12.14 - 2026-12-14

### Dependencies

- Bump the dependencies group with 2 updates ([#308](https://github.com/unbraind/pm-gantt-chart/pull/308))

## 2026.12.13 - 2026-12-13

### Dependencies

- Bump unbraind/pm-ops/.github/workflows/daily-release.yml ([#306](https://github.com/unbraind/pm-gantt-chart/pull/306))
- Bump the pm-github-workflows group with 2 updates ([#305](https://github.com/unbraind/pm-gantt-chart/pull/305))

## 2026.12.12 - 2026-12-12

### Closed

- Closed: Daily Release workflow is failing ([pm-gantt-chart-github-072477cd0a70-299](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-299.toon))

### Dependencies

- Bump the pm-toolchain group across 1 directory with 2 updates ([#297](https://github.com/unbraind/pm-gantt-chart/pull/297))

## 2026.12.11 - 2026-12-11

### Other

- Use pm-ops' shared changelog date verifier export ([pm-gantt-chart-shared-changelog-date](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-shared-changelog-date.toon))

## 2026.12.10 - 2026-12-10

No changes.

## 2026.12.8 - 2026-12-08

### Dependencies

- Bump the dependencies group with 2 updates ([#293](https://github.com/unbraind/pm-gantt-chart/pull/293))

## 2026.12.6 - 2026-12-06

### Dependencies

- Bump the pm-github-workflows group with 2 updates ([#289](https://github.com/unbraind/pm-gantt-chart/pull/289))
- Bump unbraind/pm-ops/.github/workflows/daily-release.yml ([#290](https://github.com/unbraind/pm-gantt-chart/pull/290))
- Bump minimatch from 11.0.9 to 11.0.10 ([#288](https://github.com/unbraind/pm-gantt-chart/pull/288))

## 2026.12.5 - 2026-12-05

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#286](https://github.com/unbraind/pm-gantt-chart/pull/286))

## 2026.12.4 - 2026-12-04

### Dependencies

- Bump the pm-toolchain group across 1 directory with 3 updates ([#282](https://github.com/unbraind/pm-gantt-chart/pull/282))
- Bump cross-spawn from 7.0.6 to 7.1.2 ([#284](https://github.com/unbraind/pm-gantt-chart/pull/284))

## 2026.12.3 - 2026-12-03

No changes.

## 2026.11.27 - 2026-12-01

### Fixed

- gantt drift masks invalid snapshot input with a missing moved-row error ([pm-gantt-chart-github-072477cd0a70-253](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-253.toon))

### Dependencies

- Bump the dependencies group with 2 updates ([#280](https://github.com/unbraind/pm-gantt-chart/pull/280))
- Bump unbraind/pm-ops/.github/workflows/daily-release.yml from 2026.11.22 to 2026.11.24 ([#274](https://github.com/unbraind/pm-gantt-chart/pull/274))
- Bump @unbrained/pm-cli from 2026.11.23 to 2026.11.24 in the pm-toolchain group ([#271](https://github.com/unbraind/pm-gantt-chart/pull/271))

## 2026.11.26 - 2026-11-26

### Closed

- Closed: Daily Release workflow is failing ([pm-gantt-chart-github-072477cd0a70-211](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-211.toon))

### Dependencies

- Bump unbraind/pm-ops/.github/workflows/daily-release.yml from 2026.11.18 to 2026.11.22 ([#265](https://github.com/unbraind/pm-gantt-chart/pull/265))

## 2026.11.24 - 2026-11-24

No changes.

## 2026.11.22 - 2026-11-22

### Dependencies

- Bump unbraind/pm-github/.github/workflows/pm-github-closeout.yml ([#258](https://github.com/unbraind/pm-gantt-chart/pull/258))
- Bump unbraind/pm-ops/.github/workflows/daily-release.yml ([#257](https://github.com/unbraind/pm-gantt-chart/pull/257))
- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#259](https://github.com/unbraind/pm-gantt-chart/pull/259))

## 2026.11.20 - 2026-11-20

No changes.

## 2026.11.18 - 2026-11-18

### Dependencies

- Bump the dependencies group across 1 directory with 2 updates ([#249](https://github.com/unbraind/pm-gantt-chart/pull/249))
- Bump @unbrained/pm-cli from 2026.11.13 to 2026.11.14 in the pm-toolchain group ([#248](https://github.com/unbraind/pm-gantt-chart/pull/248))

## 2026.11.16 - 2026-11-17

### Other

- Apply Fleet CI v2 quick PR and deep tiers ([pm-gantt-chart-ci-v2](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-ci-v2.toon))

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#244](https://github.com/unbraind/pm-gantt-chart/pull/244))

## 2026.11.15 - 2026-11-15

### Dependencies

- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#237](https://github.com/unbraind/pm-gantt-chart/pull/237))
- Bump unbraind/pm-github/.github/workflows/pm-github-closeout.yml ([#236](https://github.com/unbraind/pm-gantt-chart/pull/236))

## 2026.11.14 - 2026-11-14

### Other

- Close delivered pm items and reserve in progress for active work (2026-10-24) ([pm-gantt-chart-1j46](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-1j46.toon))

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#232](https://github.com/unbraind/pm-gantt-chart/pull/232))

## 2026.11.13 - 2026-11-13

### Dependencies

- Bump @unbrained/pm-cli ([#229](https://github.com/unbraind/pm-gantt-chart/pull/229))
- Bump jscpd ([#226](https://github.com/unbraind/pm-gantt-chart/pull/226))
- Bump @unbrained/pm-cli ([#225](https://github.com/unbraind/pm-gantt-chart/pull/225))

## 2026.11.11 - 2026-11-11

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#223](https://github.com/unbraind/pm-gantt-chart/pull/223))
- Bump the pm-toolchain group with 3 updates ([#222](https://github.com/unbraind/pm-gantt-chart/pull/222))

## 2026.11.8 - 2026-11-08

### Dependencies

- Bump the codeql-action group across 1 directory with 2 updates ([#217](https://github.com/unbraind/pm-gantt-chart/pull/217))
- Bump unbraind/pm-github/.github/workflows/pm-github-closeout.yml ([#219](https://github.com/unbraind/pm-gantt-chart/pull/219))
- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#218](https://github.com/unbraind/pm-gantt-chart/pull/218))

## 2026.11.7 - 2026-11-07

### Fixed

- Post-release main CI adds an empty Unreleased section and fails changelog:check ([pm-gantt-chart-post-release-changelog](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-post-release-changelog.toon))

## 2026.11.5 - 2026-11-05

### Other

- Migrate Gantt toolchain contracts and document the declared SDK minimum ([pm-gantt-chart-sdk-docs](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-sdk-docs.toon))

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#212](https://github.com/unbraind/pm-gantt-chart/pull/212))

## 2026.11.3 - 2026-11-03

### Closed

- Closed: Daily Release workflow is failing ([pm-gantt-chart-github-072477cd0a70-193](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-193.toon))

### Dependencies

- Bump the pm-toolchain group across 1 directory with 3 updates ([#207](https://github.com/unbraind/pm-gantt-chart/pull/207))
- Bump the dependencies group with 2 updates ([#208](https://github.com/unbraind/pm-gantt-chart/pull/208))

## 2026.11.1 - 2026-11-01

### Dependencies

- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#205](https://github.com/unbraind/pm-gantt-chart/pull/205))
- Bump unbraind/pm-github/.github/workflows/pm-github-closeout.yml ([#204](https://github.com/unbraind/pm-gantt-chart/pull/204))

## 2026.10.31 - 2026-10-31

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#201](https://github.com/unbraind/pm-gantt-chart/pull/201))

## 2026.10.30 - 2026-10-30

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#199](https://github.com/unbraind/pm-gantt-chart/pull/199))

## 2026.10.29 - 2026-10-29

### Added

- Separate active effort from declared external waits ([pm-gantt-chart-effort-waiting](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-effort-waiting.toon))

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#196](https://github.com/unbraind/pm-gantt-chart/pull/196))

## 2026.10.28 - 2026-10-28

### Added

- Explain moved goal dates between saved resource schedules ([pm-gantt-chart-schedule-drift](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-schedule-drift.toon))
- Calibrate future task durations from verified observed episodes ([pm-gantt-chart-observed-duration](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-observed-duration.toon))

### Other

- Stop Hound from linting generated dist/ output ([pm-gantt-chart-hound-esm](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-hound-esm.toon))

### Closed

- Closed: Daily Release workflow is failing ([pm-gantt-chart-github-072477cd0a70-187](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-187.toon))

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#194](https://github.com/unbraind/pm-gantt-chart/pull/194))
- Bump the pm-toolchain group with 3 updates ([#188](https://github.com/unbraind/pm-gantt-chart/pull/188))

## 2026.10.26 - 2026-10-26

### Fixed

- Point the npm homepage at the package's website and link the author ([pm-gantt-chart-mmmr](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-mmmr.toon))

### Closed

- Closed: Daily Release workflow is failing ([pm-gantt-chart-github-072477cd0a70-181](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-181.toon))

## 2026.10.25 - 2026-10-25

### Added

- Compare resource-constrained schedule scenarios and select revision-checked plans ([pm-gantt-chart-resource-scenarios](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-resource-scenarios.toon))

### Other

- Reconcile stale in-progress tracker records (2026-10-23) ([pm-gantt-chart-reconcile-1023](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-reconcile-1023.toon))

### Dependencies

- Bump unbraind/pm-github/.github/workflows/pm-github-closeout.yml ([#176](https://github.com/unbraind/pm-gantt-chart/pull/176))
- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#175](https://github.com/unbraind/pm-gantt-chart/pull/175))
- Bump the codeql-action group with 2 updates ([#174](https://github.com/unbraind/pm-gantt-chart/pull/174))

## 2026.10.24 - 2026-10-24

### Added

- Propose minimal explicit repairs for infeasible deadlines ([pm-gantt-chart-deadline-repair](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-deadline-repair.toon))
- Render reproducible completion intervals for declared scheduling uncertainty ([pm-gantt-chart-uncertainty-intervals](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-uncertainty-intervals.toon))

### Fixed

- Replace non-installable README source shorthand with registry activation ([pm-gantt-chart-install-routes-1022](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-install-routes-1022.toon))

### Closed

- Closed: Daily Release workflow is failing ([pm-gantt-chart-github-072477cd0a70-169](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-169.toon))

### Dependencies

- Bump jscpd ([#172](https://github.com/unbraind/pm-gantt-chart/pull/172))

## 2026.10.23 - 2026-10-23

### Changed

- Repin the gated pm-github issue sync caller to pm-github 2026.10.15 ([pm-gantt-chart-722n](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-722n.toon))
- Adopt pm-github 2026.10.16: default-branch-safe gated sync and daily gated closeout PRs ([pm-gantt-chart-nf8g](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-nf8g.toon))

### Fixed

- The changelog gate stamps an untagged version with the current date, so its verdict flips every midnight with no commit ([pm-gantt-chart-jv7f](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-jv7f.toon))
- The release job authenticated with a stored npm token that expired, so publishing stopped while every other gate stayed green ([pm-gantt-chart-mzvd](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-mzvd.toon))
- A release run bumped and committed a new version every night while publishing was impossible, because the only externally-failable step runs last ([pm-gantt-chart-71s4](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-71s4.toon))

### Security

- Removed the vulnerable braces chain from duplication tooling ([pm-gantt-chart-e7rd](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-e7rd.toon))

### Other

- Enable GitHub CodeQL code scanning ([pm-gantt-chart-tpgu](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-tpgu.toon))
- Render package visuals with build-time Triplicate tokens ([pm-gantt-chart-triplicate](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-triplicate.toon))

### Closed

- Closed: Seeded uncertainty changes per-ID quantiles when accepted Unicode IDs are reordered ([pm-gantt-chart-github-072477cd0a70-167](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-167.toon))
- Closed: Shell scalar assignments are read from raw text, so a comment can flag an unattested publish ([pm-gantt-chart-grjk](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-grjk.toon))

### Dependencies

- Bump the pm-toolchain group across 1 directory with 3 updates ([#162](https://github.com/unbraind/pm-gantt-chart/pull/162))

## 2026.10.20 - 2026-10-20

### Dependencies

- Bump the pm-toolchain group across 1 directory with 3 updates ([#159](https://github.com/unbraind/pm-gantt-chart/pull/159))
- Bump eslint ([#160](https://github.com/unbraind/pm-gantt-chart/pull/160))

## 2026.10.19 - 2026-10-19

### Fixed

- Standalone SVG becomes solid black in Inkscape after CSS-variable paints in \#152 ([pm-gantt-chart-github-072477cd0a70-153](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-153.toon))

## 2026.10.18 - 2026-10-18

### Dependencies

- Bump the codeql-action group with 2 updates ([#154](https://github.com/unbraind/pm-gantt-chart/pull/154))

## 2026.10.17 - 2026-10-17

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#150](https://github.com/unbraind/pm-gantt-chart/pull/150))

## 2026.10.16 - 2026-10-16

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#147](https://github.com/unbraind/pm-gantt-chart/pull/147))

## 2026.10.15 - 2026-10-15

### Other

- Enable the gated GitHub issue sync and drop the braces chain ([pm-gantt-chart-maint1014](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-maint1014.toon))

### Dependencies

- Bump @unbrained/pm-cli ([#144](https://github.com/unbraind/pm-gantt-chart/pull/144))

## 2026.10.14 - 2026-10-14

### Fixed

- Use registry ordering semantics for Gantt schedules and inverse-edge cycle detection ([pm-gantt-chart-github-072477cd0a70-135](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-135.toon))

### Dependencies

- Bump the dependencies group across 1 directory with 3 updates ([#138](https://github.com/unbraind/pm-gantt-chart/pull/138))
- Bump @unbrained/pm-cli ([#137](https://github.com/unbraind/pm-gantt-chart/pull/137))

## 2026.10.10 - 2026-10-10

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#133](https://github.com/unbraind/pm-gantt-chart/pull/133))

## 2026.10.9 - 2026-10-09

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#131](https://github.com/unbraind/pm-gantt-chart/pull/131))

## 2026.10.5 - 2026-10-05

### Other

- Auto-merge green Dependabot updates and group the pm toolchain into one daily PR ([pm-gantt-chart-krx1](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-krx1.toon))

### Dependencies

- Bump the codeql-action group across 1 directory with 2 updates ([#123](https://github.com/unbraind/pm-gantt-chart/pull/123))

## 2026.9.26 - 2026-09-26

### Fixed

- A publish that npm accepts late is reported as failed and the GitHub Release is skipped on bun mirror lag ([pm-gantt-chart-w9wu](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-w9wu.toon))

### Other

- Certify pm CLI 2026.9.23 and adopt the guarded pm-ops merge-driver launcher ([pm-gantt-chart-ioyz](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-ioyz.toon))

## 2026.9.23 - 2026-09-23

### Dependencies

- Bump @types/node from 26.5.1 to 26.6.2 ([#115](https://github.com/unbraind/pm-gantt-chart/pull/115))
- Bump yaml from 2.9.0 to 2.9.1 ([#116](https://github.com/unbraind/pm-gantt-chart/pull/116))

## 2026.9.18 - 2026-09-18

### Other

- Certify pm CLI 2026.9.17 ([pm-gantt-chart-jbem](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-jbem.toon))

## 2026.9.13 - 2026-09-13

### Other

- Certify pm CLI 2026.9.12 and the pm-ops 2026.9.11 auditor ([pm-gantt-chart-7kuc](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-7kuc.toon))

### Dependencies

- Bump pm-changelog from 2026.9.6 to 2026.9.9 ([#108](https://github.com/unbraind/pm-gantt-chart/pull/108))
- Bump @types/node from 26.4.1 to 26.5.1 ([#107](https://github.com/unbraind/pm-gantt-chart/pull/107))
- Bump the codeql-action group with 2 updates ([#109](https://github.com/unbraind/pm-gantt-chart/pull/109))

## 2026.9.11 - 2026-09-11

### Other

- Certify pm CLI 2026.9.10 and pick up the canonical auditor fixes the lockfile was holding back ([pm-gantt-chart-1psl](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-1psl.toon))

## 2026.9.9 - 2026-09-09

No changes.

## 2026.9.8 - 2026-09-08

### Security

- Consume the canonical attestation gate instead of carrying a copy of it ([pm-gantt-chart-k2pz](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-k2pz.toon))

## 2026.9.6 - 2026-09-06

### Other

- Pin pm toolchain to 2026.9.5 and changelog 2026.9.2 ([pm-gantt-chart-0i4c](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-0i4c.toon))

### Dependencies

- Bump @types/node from 26.4.0 to 26.4.1 ([#95](https://github.com/unbraind/pm-gantt-chart/pull/95))

## 2026.9.1 - 2026-09-01

### Fixed

- Split codeql-action bumps deadlock the codeql check, because init and analyze can only pass together ([pm-gantt-chart-vwdk](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-vwdk.toon))

### Closed

- Closed: Daily Release workflow is failing ([pm-gantt-chart-github-072477cd0a70-81](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-81.toon))

### Dependencies

- Bump @types/node from 26.3.0 to 26.4.0 ([#92](https://github.com/unbraind/pm-gantt-chart/pull/92))
- Bump @unbrained/pm-cli from 2026.8.26 to 2026.8.27 ([#93](https://github.com/unbraind/pm-gantt-chart/pull/93))

## 2026.8.31 - 2026-08-31

### Fixed

- Rebase the attested-publish release fix onto current main ([pm-gantt-chart-tk14](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-tk14.toon))
- A failed provenance publish silently falls back to an unattested one ([pm-gantt-chart-8e6f](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-8e6f.toon))

### Closed

- Closed: Pin pm-changelog 2026.8.30 before the next release ([pm-gantt-chart-kn18](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-kn18.toon))

### Dependencies

- Bump @types/node from 26.2.0 to 26.3.0 ([#85](https://github.com/unbraind/pm-gantt-chart/pull/85))
- Bump @unbrained/pm-cli from 2026.8.24 to 2026.8.26 ([#86](https://github.com/unbraind/pm-gantt-chart/pull/86))

## 2026.8.29 - 2026-08-29

No changes.

## 2026.8.28 - 2026-08-28

### Fixed

- Adopt the canonical SDK-certified complete-list reader ([pm-gantt-chart-olgh](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-olgh.toon))

### Other

- Alert on daily release failure and require merge drivers in CI ([pm-gantt-chart-wo9g](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-wo9g.toon))

### Closed

- Closed: The identity gate deadlocks the one remediation its own failure message prescribes ([pm-gantt-chart-l6m0](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-l6m0.toon))
- Closed: Full git history retains personal identity and redacted host-path artifacts ([pm-gantt-chart-github-072477cd0a70-71](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-github-072477cd0a70-71.toon))

## 2026.8.18 - 2026-08-18

### Fixed

- The pinned pm-cli is a version behind the fleet, so the prepare script strips two merge-fence rules from .gitattributes on every install ([pm-gantt-chart-sszc](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-sszc.toon))
- Installed gantt export rejects every documented shaping and format flag ([pm-gantt-chart-qjqk](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-qjqk.toon))
- Fresh installs fail strict health because manifest.json carries an unsupported pm key ([pm-gantt-chart-ugun](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-ugun.toon))
- Refuse incomplete list-all envelopes before rendering a Gantt chart ([pm-gantt-chart-uidc](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-uidc.toon))

## 2026.8.17 - 2026-08-17

### Fixed

- The pm CLI compatibility floor was declared only in peerDependencies, which only npm enforces, and not in manifest.json pm_min_version, which is the field the CLI enforces ([pm-gantt-chart-ud0y](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-ud0y.toon))

## 2026.8.16 - 2026-08-16

### Fixed

- The gantt export alias silently drops out of the preflight override's scope and nothing binds the scope to the registered commands ([pm-gantt-chart-wjv5](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-wjv5.toon))

### Dependencies

- Bump pm-ops from 2026.8.8 to 2026.8.10 ([#64](https://github.com/unbraind/pm-gantt-chart/pull/64))
- Bump @types/node from 26.1.2 to 26.2.0 ([#63](https://github.com/unbraind/pm-gantt-chart/pull/63))
- Bump pm-changelog from 2026.8.6 to 2026.8.12 ([#62](https://github.com/unbraind/pm-gantt-chart/pull/62))

## 2026.8.15 - 2026-08-15

### Fixed

- Scope preflight override to pm-gantt-chart's owned command ([pm-gantt-chart-hjs4](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-hjs4.toon))

## 2026.8.14 - 2026-08-14

### Fixed

- pm gantt refuses to run on any tracker that uses symmetric related links, because cycle detection ignores the dependency kind ([pm-gantt-chart-k8wm](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-k8wm.toon))
- Bring pm-gantt-chart index.ts to 100/100/100 coverage ([pm-gantt-chart-hgwy](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-hgwy.toon))

## 2026.8.11 - 2026-08-11

### Other

- Raise the coverage gate from 88/87/90 toward the fleet mandate of 100 ([pm-gantt-chart-6vtx](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-6vtx.toon))

## 2026.8.10 - 2026-08-10

### Fixed

- Fix release publish ordering ahead of protected main push ([pm-gantt-chart-wm40](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-wm40.toon))
- Propagate the docstring gate entry guard fix ([pm-gantt-chart-sklm](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-sklm.toon))
- The mandatory docstring gate could skip its own scan and still exit zero ([pm-gantt-chart-canw](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-canw.toon))

### Other

- Adopt the canonical pm-ops docstring gate ([pm-gantt-chart-d628](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-d628.toon))

## 2026.8.7 - 2026-08-07

### Other

- Gate CI on strict tracked pm project health ([pm-gantt-chart-th16](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-th16.toon))

## 2026.8.4 - 2026-08-04

### Other

- Resolve pm-changelog to the release that derives release dates in UTC ([pm-gantt-chart-lfn2](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-lfn2.toon))

## 2026.8.3 - 2026-08-03

### Dependencies

- Bump pm-changelog from 2026.7.25 to 2026.7.29 ([#47](https://github.com/unbraind/pm-gantt-chart/pull/47))
- Bump @types/node from 26.1.1 to 26.1.2 ([#48](https://github.com/unbraind/pm-gantt-chart/pull/48))

## 2026.8.1 - 2026-08-01

### Fixed

- Release commits discard the rebuilt dist, so the git-install path serves the previous version ([pm-gantt-chart-2vy7](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-2vy7.toon))

## 2026.7.29 - 2026-07-29

### Added

- Enforce a real coverage gate by running tests against TypeScript sources ([pm-gantt-chart-jen6](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-jen6.toon))

### Other

- Adopt pm-cli 2026.7.29 ([pm-gantt-chart-eyn7](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-eyn7.toon))

## 2026.7.28 - 2026-07-28

### Other

- Adopt pm-cli 2026.7.28 and migrate activation tests to the real SDK harness ([pm-gantt-chart-y6ad](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-y6ad.toon))
- Adopt pm-cli 2026.7.27 dependency ranges ([pm-gantt-chart-gwbg](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-gwbg.toon))

## 2026.7.27 - 2026-07-27

### Removed

- Adopt pm-cli 2026.7.26 typed authoring contracts and remove the any-cast defineExtension shim ([pm-gantt-chart-cg0u](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-cg0u.toon))

## 2026.7.26 - 2026-07-26

### Other

- Enable governance duplicate-detection advisory mode and adopt pm-cli 2026.7.25 ([pm-gantt-chart-0m58](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-0m58.toon))

### Dependencies

- Bump pm-changelog from 2026.7.24 to 2026.7.25 ([#37](https://github.com/unbraind/pm-gantt-chart/pull/37))

## 2026.7.25 - 2026-07-25

### Other

- Adopt --respect-item-release in changelog scripts and bump pm-changelog to 2026.7.24 ([pm-gantt-chart-596n](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-596n.toon))

### Closed

- Closed: pm item reads are capped at Node's 1 MiB spawnSync default, so a mature tracker fails with no diagnosis ([pm-gantt-chart-b0hm](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-b0hm.toon))

## 2026.7.23 - 2026-07-23

### Other

- Adopt pm field-aware merge driver for multi-agent branch-merge safety ([pm-gantt-chart-xcqd](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-xcqd.toon))

### Closed

- Closed: Recommend pm merge reconcile (2026.7.22) over raw history-repair in Multi-agent merge safety docs ([pm-gantt-chart-6vw2](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-6vw2.toon))

## 2026.7.22 - 2026-07-22

No changes.

## 2026.7.20 - 2026-07-20

### Dependencies

- Bump actions/setup-node from 6 to 7 ([#26](https://github.com/unbraind/pm-gantt-chart/pull/26))
- Bump pm-changelog from 2026.7.11 to 2026.7.18 ([#27](https://github.com/unbraind/pm-gantt-chart/pull/27))
- Bump @unbrained/pm-cli from 2026.7.11 to 2026.7.18 ([#28](https://github.com/unbraind/pm-gantt-chart/pull/28))

## 2026.7.13 - 2026-07-13

### Dependencies

- Bump pm-changelog from 2026.7.10 to 2026.7.11 ([#24](https://github.com/unbraind/pm-gantt-chart/pull/24))
- Bump @unbrained/pm-cli from 2026.7.10 to 2026.7.11 ([#25](https://github.com/unbraind/pm-gantt-chart/pull/25))

## 2026.7.11 - 2026-07-11

### Dependencies

- Bump actions/checkout from 6 to 7

## 2026.7.10-1 - 2026-07-10

### Added

- Add % complete (progress) rendering to Gantt bars ([pm-gantt-chart-gtqn](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-gtqn.toon))
- Highlight overdue / deadline-risk items in Gantt charts ([pm-gantt-chart-30wt](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-30wt.toon))
- Distinguish off-window items from genuinely undated items in ASCII/HTML ([pm-gantt-chart-htj5](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-htj5.toon))
- Add a TODAY marker to the HTML Gantt export (parity with ASCII/Mermaid) ([pm-gantt-chart-169m](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-169m.toon))

### Fixed

- Fix SVG progress label duplication, canvas sizing, and TODAY rule layering ([pm-gantt-chart-3mqi](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-3mqi.toon))
- Adversarial review pass 2026-07-10 ([pm-gantt-chart-nqio](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-nqio.toon))

### Other

- Production-readiness audit 2026-05-28 ([pm-gantt-chart-kwkp](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-kwkp.toon))
- Full-cycle hardening wave: pm-gantt-chart ([pm-gantt-chart-t9de](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-t9de.toon))
- Harden release bun-verify so registry-mirror lag cannot block the GitHub release ([pm-gantt-chart-nq00](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-nq00.toon))

## 2026.7.10 - 2026-07-10

### Added

- Add SVG export, chart width control, and progress alias to gantt ([pm-gantt-chart-3dnj](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-3dnj.toon))

### Other

- Ecosystem release readiness pass 2026-07-06 ([pm-gantt-chart-f8vx](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-f8vx.toon))

## 2026.7.7 - 2026-07-07

No changes.

## 2026.7.6 - 2026-07-06

### Fixed

- Fix release CI ordering (publish-before-tag) ([pm-gantt-chart-m3y4](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-m3y4.toon))

### Other

- Align Node engine with pm CLI runtime ([pm-gantt-chart-bkph](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-bkph.toon))
- Regenerate CHANGELOG after pm close item ([pm-gantt-chart-2r7k](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-2r7k.toon))

## 2026.6.14 - 2026-06-14

### Added

- Add structured JSON output format to the gantt exporter ([pm-gantt-chart-53tr](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-53tr.toon))

## 2026.6.13 - 2026-06-13

No changes.

## 2026.6.10-1 - 2026-06-10

No changes.

## 2026.6.10 - 2026-06-09

No changes.

## 2026.6.9 - 2026-06-09

### Added

- Add --milestones markers to gantt chart and exports ([pm-gantt-chart-xqak](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-xqak.toon))

## 2026.6.8 - 2026-06-08

No changes.

## 2026.6.7 - 2026-06-07

### Added

- Add schedule risk columns to Gantt CSV exports ([pm-gantt-chart-4a5d](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-4a5d.toon))

### Other

- Harden release readiness checks ([pm-gantt-chart-ws4i](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-ws4i.toon))
- Align package dependencies to pm CLI/SDK 2026.6.6 ([pm-gantt-chart-yv1k](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/chores/pm-gantt-chart-yv1k.toon))

## 2026.6.5 - 2026-06-05

No changes.

## 2026.6.4-1 - 2026-06-04

### Added

- preflight: data-sanity gate (hard-fail on dependency cycles, warn on soft issues) ([pm-gantt-chart-ayz2](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-ayz2.toon))

## 2026.6.4 - 2026-06-04

### Added

- Slack/float, infeasible-deadline flag, ASCII TODAY marker, HTML summary + assignee workload ([pm-gantt-chart-ao93](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-ao93.toon))

## 2026.6.3 - 2026-06-02

### Added

- Add --to date-window clip ([pm-gantt-chart-fotb](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-fotb.toon))
- Add sprint/release/status group-by keys ([pm-gantt-chart-f2mr](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-f2mr.toon))
- Add --critical-only filter (mark already existed) ([pm-gantt-chart-xkr0](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-xkr0.toon))
- Add CSV schedule export format (id,title,start,end,duration,deps,status) ([pm-gantt-chart-3reu](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-3reu.toon))
- Deepen gantt: scheduling, csv, sprint/release/status grouping, --to ([pm-gantt-chart-uscf](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-uscf.toon))

### Changed

- Decision: estimate source = estimated_minutes via 8h workday; no capability change (exporter is under importers) ([pm-gantt-chart-g2pj](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/decisions/pm-gantt-chart-g2pj.toon))

### Other

- Decision: forward-schedule from anchor, back-anchor to reachable deadlines, chain may overrun deadline ([pm-gantt-chart-oy33](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/decisions/pm-gantt-chart-oy33.toon))
- Unit tests for scheduler, critical path, csv/mermaid renderers ([pm-gantt-chart-tc2y](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-tc2y.toon))
- Dependency-aware --schedule mode + --default-duration ([pm-gantt-chart-ifbx](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-ifbx.toon))

## 2026.6.2 - 2026-06-02

### Added

- Add gantt export (mermaid/html/ascii) + critical-path, assignee grouping, --from window ([pm-gantt-chart-q3zh](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-q3zh.toon))

## 2026.6.1 - 2026-06-01

### Fixed

- Command handler threw plain Error (no exitCode) → runtime double-invocation ([pm-gantt-chart-hl8t](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-hl8t.toon))

## 2026.5.31 - 2026-05-31

No changes.

## 2026.5.30 - 2026-05-30

No changes.

## 2026.5.29 - 2026-05-29

### Added

- Hands-on functional test pass 2026-05-29 (real data) ([pm-gantt-chart-35p0](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/features/pm-gantt-chart-35p0.toon))

### Closed

- Closed: gantt: extension name typo pm-gantt-chart-chart ([pm-gantt-chart-dorh](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-dorh.toon))
- Closed: gantt: returns {error} (exit 0) on fetch failure + pollutes --json stdout ([pm-gantt-chart-80dm](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-80dm.toon))
- Closed: gantt: milestone grouping empty (pm has no milestone field; use sprint/release) ([pm-gantt-chart-f9cv](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-f9cv.toon))
- Closed: gantt: due dates ignored (read item.due_date, pm uses deadline) ([pm-gantt-chart-v0ry](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-v0ry.toon))
- Closed: gantt: --group-by ignored (kebab vs camelCase option key) ([pm-gantt-chart-76at](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/issues/pm-gantt-chart-76at.toon))

## 2026.5.28 - 2026-05-28

### Added

- Add publish retry + provenance fallback to release workflow ([pm-gantt-chart-qvnl](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-qvnl.toon))

## 2026.5.27 - 2026-05-27

### Added

- Add bun-install verification to release workflow ([pm-gantt-chart-cd9u](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-cd9u.toon))

## 2026.5.26 - 2026-05-26

### Fixed

- ci: fix release workflow step ordering ([pm-gantt-chart-y12r](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-y12r.toon))

### Other

- Release readiness hardening for pm-gantt-chart ([pm-gantt-chart-41p5](https://github.com/unbraind/pm-gantt-chart/blob/main/.agents/pm/tasks/pm-gantt-chart-41p5.toon))
