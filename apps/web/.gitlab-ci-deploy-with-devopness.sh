#!/bin/bash

INVALID_PARAMS=false

if [ -z $1 ]
then
    echo "ERROR - Invalid value for parameter 'GITLAB_DEV_LOGIN'"
    INVALID_PARAMS=true
fi

if [ -z $2 ]
then
    echo "ERROR - Invalid value for parameter 'BRANCH_NAME'"
    INVALID_PARAMS=true
fi

if [ -z $3 ]
then
    echo "ERROR - Invalid value for parameter 'DEVOPNESS_DEPLOYMENT_HOOKS'"
    INVALID_PARAMS=true
fi

if [ "$INVALID_PARAMS" = true ]
then
    echo ""
    echo "Usage: bash $0 <GITLAB_DEV_LOGIN> <BRANCH_NAME> <HOOK_URLS_FILE_PATH>"
    echo "    GITLAB_DEV_LOGIN      The dev login on GitLab"
    echo "    BRANCH_NAME           The branch to be deployed"
    echo "    HOOK_URLS_FILE_PATH   The path for a DotEnv style file containing a list of Devopness hook URLs"
    exit 1
fi

GITLAB_DEV_LOGIN=$1
BRANCH_NAME=$2
DEVOPNESS_DEPLOYMENT_HOOK_FILE=$3

DEVOPNESS_DEPLOYMENT_HOOK_URL="$(awk -v key="${GITLAB_DEV_LOGIN}" -F'=' '$1==key{print $2}' ${DEVOPNESS_DEPLOYMENT_HOOK_FILE})"
if [ -z $DEVOPNESS_DEPLOYMENT_HOOK_URL ]
then
    echo "ERROR - Devopness Hook URL not set for user ${GITLAB_DEV_LOGIN} in GitLab DEVOPNESS_DEPLOYMENT_HOOKS CI/CD variable"
    # exit 1 enable only after setup hooks for all CI users, in the meantime just log the error without failing
else
    echo "Devopness Hook URL for user ${GITLAB_DEV_LOGIN} is ${DEVOPNESS_DEPLOYMENT_HOOK_URL}"
    echo "Triggering deployment hook for branch ${BRANCH_NAME} ..."
    curl -i --silent --location --request POST "${DEVOPNESS_DEPLOYMENT_HOOK_URL}" --header 'Content-Type: application/json' --header 'Accept: application/json' --data-raw '{ "branch": "'"${BRANCH_NAME}"'" }' | head -n 1 | awk -F' ' '{print $2}'
fi
