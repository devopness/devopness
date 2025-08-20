# SWR Hooks

This section explains how to structure and consume **SWR hooks** for data fetching.

## Service hook folder structure

Each SDK resource should have its **own folder named in plural** under `src/services/hooks`. Inside this folder, include the hooks for data manipulation (e.g. create, edit, delete, ...), fetching list of data, and the corresponding tests.

**Example structure for the `daemons` resource:**

```
src/services/hooks/daemons/
├─ daemon.ts          -- Hook for data manipulation (e.g. create, edit, delete, ...)
├─ daemon.test.ts     -- Tests for data manipulation (e.g. create, edit, delete, ...)
├─ daemonList.ts      -- Hook for fetching the list of daemons
├─ daemonList.test.ts -- Tests for fetching the list of daemons
└─ index.ts           -- Exports both hooks
```

**Usage example:**

```ts
import { useDaemon, useDaemons } from 'src/services/daemons'
```

### Hook file structure

#### Fetcher

```ts
const fetcher = async (actionId: string) =>
  devopnessApi.actions.getAction(actionId)
```

#### Main function (hook)

```ts
const useAction = (
  actionId: number | undefined,
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {}
) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(actionId), [
      actionId,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
  }
}
```

`useSWR` is receiving 3 parameters:

- `actionId`: a unique identifier (to reference a specific cache).
- `fetcher`: fetcher function (which is going to be called with the previous params.
  - If the previous params is an `undefined` value this hook is going to be skipped and return the cached value).
- `options`: A object with specific config ([object's keys](https://swr.vercel.app/docs/options#options)).

**Usage example:**

```ts
const { data, isLoading, isValidating, isError } = useAction(actionId)
```
