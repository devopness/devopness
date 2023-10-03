## About this Folder

This folder contains utility packages that are used by the other packages in this repository.

## How create a new package

1. Create a new folder in this directory
2. Create a `package.json` file in the new folder
3. Add the following to the `package.json` file:

```json
{
  "name": "<your-package-name>",
  "version": "<your-package-version>",
  "main": "<your-package-main-file>",
  "license": "<your-package-license>",
  "private": true,
}
```

## How use a package

Have many ways to use a package, but the most common is:

- Importing the package in the file you want to use it in. e.g: `import { <your-package-name> } from '<your-package-name>'`
- Using the name of the package on some config file. e.g: `extends: ['<your-package-name>']`
