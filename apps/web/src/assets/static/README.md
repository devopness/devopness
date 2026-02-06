# Static assets

Static files and HTML pages to be made publicly accessible via https://assets.devopness.com/static
Use case: static files to consumed by Devopness services other than the `devopness-web-app`, for example the landing page deployed to user servers when our backend completes `virtual host:deploy`.

## WARNING - PLEASE DO NOT ADD ANY SENSITIVE CONTENT TO THIS FOLDER

The content of this folder, except this `README.md` file, is automatically uploaded to an `AWS S3` bucket by [staging deploy workflow](../../../.github/workflows/deploy-staging.yml).

As the bucket objects are publicly accessible via https://assets.devopness.com/static, **PLEASE DO NOT ADD ANY SENSITIVE CONTENT TO THIS FOLDER**

# TO DO

Use Devopness, instead of GitHub action, to deploy static files to `AWS S3` as part of production deployment.
