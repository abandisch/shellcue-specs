# ShellCue completion specs

Completion specs for [ShellCue](https://github.com/abandisch/shellcue), a terminal autocomplete popup. Most TypeScript files under `src/` describe one command-line tool (its subcommands, options and arguments); a few are shared helpers or type declarations.

This repository is a fork of [withfig/autocomplete](https://github.com/withfig/autocomplete), reduced to the spec sources and the licence. It has no package manifest, build tooling or automation of its own; the packages that specs import are supplied by ShellCue's compiler.

## How ShellCue uses it

ShellCue's build fetches one pinned commit of this repository, compiles `src/` with its own compiler and bundles the result into the app. Nothing in this repository is installed or run, and the app does not fetch specs when it runs.

The pinned commit is the single line in `packages/spec-compiler/SPECS_COMMIT` in the ShellCue repository. A change made here reaches ShellCue only when that line is updated.

Not everything under `src/` ships: the compiler leaves out a few specs, and removes icons that point at remote addresses.

## Licence

MIT; see [LICENSE](LICENSE). The specs were written by the contributors to withfig/autocomplete.
