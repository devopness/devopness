#!/bin/bash

MAXIMUM_MB_SIZE=5

du -sh public/*.js | grep -E '^[0-9,.]+M' | (
    exceededCount=0

    while read size file; do
        numberSize=$(grep -oE '^[0-9]+' <<< $size)
        [ ${numberSize:?} -le $MAXIMUM_MB_SIZE ] && continue

        echo "[ERROR] File '${file:?}' with a size of ${size}iB exceeded the limit of ${MAXIMUM_MB_SIZE}MiB"
        let exceededCount++
    done

    exit $exceededCount
)
