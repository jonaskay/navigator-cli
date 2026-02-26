navigator-cli
=================

Use your coding agenta as a pair programming navigator


[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/navigator-cli.svg)](https://npmjs.org/package/navigator-cli)
[![Downloads/week](https://img.shields.io/npm/dw/navigator-cli.svg)](https://npmjs.org/package/navigator-cli)


<!-- toc -->
* [Usage](#usage)
* [Commands](#commands)
<!-- tocstop -->
# Usage
<!-- usage -->
```sh-session
$ npm install -g navigator-cli
$ navigator COMMAND
running command...
$ navigator (--version)
navigator-cli/0.0.0 darwin-arm64 node-v22.19.0
$ navigator --help [COMMAND]
USAGE
  $ navigator COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`navigator hello PERSON`](#navigator-hello-person)
* [`navigator hello world`](#navigator-hello-world)
* [`navigator help [COMMAND]`](#navigator-help-command)
* [`navigator plugins`](#navigator-plugins)
* [`navigator plugins add PLUGIN`](#navigator-plugins-add-plugin)
* [`navigator plugins:inspect PLUGIN...`](#navigator-pluginsinspect-plugin)
* [`navigator plugins install PLUGIN`](#navigator-plugins-install-plugin)
* [`navigator plugins link PATH`](#navigator-plugins-link-path)
* [`navigator plugins remove [PLUGIN]`](#navigator-plugins-remove-plugin)
* [`navigator plugins reset`](#navigator-plugins-reset)
* [`navigator plugins uninstall [PLUGIN]`](#navigator-plugins-uninstall-plugin)
* [`navigator plugins unlink [PLUGIN]`](#navigator-plugins-unlink-plugin)
* [`navigator plugins update`](#navigator-plugins-update)

## `navigator hello PERSON`

Say hello

```
USAGE
  $ navigator hello PERSON -f <value>

ARGUMENTS
  PERSON  Person to say hello to

FLAGS
  -f, --from=<value>  (required) Who is saying hello

DESCRIPTION
  Say hello

EXAMPLES
  $ navigator hello friend --from oclif
  hello friend from oclif! (./src/commands/hello/index.ts)
```

_See code: [src/commands/hello/index.ts](https://github.com/jonaskay/navigator-cli/blob/v0.0.0/src/commands/hello/index.ts)_

## `navigator hello world`

Say hello world

```
USAGE
  $ navigator hello world

DESCRIPTION
  Say hello world

EXAMPLES
  $ navigator hello world
  hello world! (./src/commands/hello/world.ts)
```

_See code: [src/commands/hello/world.ts](https://github.com/jonaskay/navigator-cli/blob/v0.0.0/src/commands/hello/world.ts)_

## `navigator help [COMMAND]`

Display help for navigator.

```
USAGE
  $ navigator help [COMMAND...] [-n]

ARGUMENTS
  [COMMAND...]  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for navigator.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/v6.2.37/src/commands/help.ts)_

## `navigator plugins`

List installed plugins.

```
USAGE
  $ navigator plugins [--json] [--core]

FLAGS
  --core  Show core plugins.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  List installed plugins.

EXAMPLES
  $ navigator plugins
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.56/src/commands/plugins/index.ts)_

## `navigator plugins add PLUGIN`

Installs a plugin into navigator.

```
USAGE
  $ navigator plugins add PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into navigator.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the NAVIGATOR_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the NAVIGATOR_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ navigator plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ navigator plugins add myplugin

  Install a plugin from a github url.

    $ navigator plugins add https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ navigator plugins add someuser/someplugin
```

## `navigator plugins:inspect PLUGIN...`

Displays installation properties of a plugin.

```
USAGE
  $ navigator plugins inspect PLUGIN...

ARGUMENTS
  PLUGIN...  [default: .] Plugin to inspect.

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Displays installation properties of a plugin.

EXAMPLES
  $ navigator plugins inspect myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.56/src/commands/plugins/inspect.ts)_

## `navigator plugins install PLUGIN`

Installs a plugin into navigator.

```
USAGE
  $ navigator plugins install PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into navigator.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the NAVIGATOR_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the NAVIGATOR_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ navigator plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ navigator plugins install myplugin

  Install a plugin from a github url.

    $ navigator plugins install https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ navigator plugins install someuser/someplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.56/src/commands/plugins/install.ts)_

## `navigator plugins link PATH`

Links a plugin into the CLI for development.

```
USAGE
  $ navigator plugins link PATH [-h] [--install] [-v]

ARGUMENTS
  PATH  [default: .] path to plugin

FLAGS
  -h, --help          Show CLI help.
  -v, --verbose
      --[no-]install  Install dependencies after linking the plugin.

DESCRIPTION
  Links a plugin into the CLI for development.

  Installation of a linked plugin will override a user-installed or core plugin.

  e.g. If you have a user-installed or core plugin that has a 'hello' command, installing a linked plugin with a 'hello'
  command will override the user-installed or core plugin implementation. This is useful for development work.


EXAMPLES
  $ navigator plugins link myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.56/src/commands/plugins/link.ts)_

## `navigator plugins remove [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ navigator plugins remove [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ navigator plugins unlink
  $ navigator plugins remove

EXAMPLES
  $ navigator plugins remove myplugin
```

## `navigator plugins reset`

Remove all user-installed and linked plugins.

```
USAGE
  $ navigator plugins reset [--hard] [--reinstall]

FLAGS
  --hard       Delete node_modules and package manager related files in addition to uninstalling plugins.
  --reinstall  Reinstall all plugins after uninstalling.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.56/src/commands/plugins/reset.ts)_

## `navigator plugins uninstall [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ navigator plugins uninstall [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ navigator plugins unlink
  $ navigator plugins remove

EXAMPLES
  $ navigator plugins uninstall myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.56/src/commands/plugins/uninstall.ts)_

## `navigator plugins unlink [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ navigator plugins unlink [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ navigator plugins unlink
  $ navigator plugins remove

EXAMPLES
  $ navigator plugins unlink myplugin
```

## `navigator plugins update`

Update installed plugins.

```
USAGE
  $ navigator plugins update [-h] [-v]

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Update installed plugins.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.56/src/commands/plugins/update.ts)_
<!-- commandsstop -->
