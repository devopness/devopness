# Static assets
Static files and HTML pages to be consumed by Devopness services other than the `devopness-web-app`,  publicly accessible via https://assets.devopness.com/static

## WARNING - PLEASE DO NOT ADD ANY SENSITIVE CONTENT TO THIS FOLDER

The content of this folder, except this `README.md` file, is automatically uploaded to a `AWS S3` bucket by [staging deploy workflow](../../../.github/workflows/deploy-staging.yml).

As the bucket objects are publicly accessible via https://assets.devopness.com/static, **PLEASE DO NOT ADD ANY SENSITIVE CONTENT TO THIS FOLDER**

# TO DO
Use Devopness, instead of GitHub action, to deploy static files to `AWS S3` as part of production deployment.
