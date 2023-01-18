# Summary
Using redux to manage requests it was needed a robust structure to manage all these data. Although the very well defined pattern of how to consume the API data and manage UI states within the application, there was no retry patterns and error feedback, and the fluidity that the data cache offers.

It's aimed to be a migration guide where following these steps and understanding the information contained here make it able to refactor an entire page, replacing the redux fetch data to the new SWR structure and mount the breadcrumb using that data.

Using SWR we started to fetch data using the built-in retry logic that SWR offers, use optimistic UI, and show feedback to users in an abstracted way, as shown in the example below:

```js
`containers/Home/index.js`

const {isLoading, isError, data} = useHome()
```

# Service hook
Each SDK resource must have a hook in `/services/hooks` specific to it. Following the naming pattern using the plural to fetch data list and singular to fetch a specific item, for example:

`src\services\hooks\action.ts`: This file provide a hook which based in a unique identifier fetch a specific `action` data.

`src\services\hooks\actions.ts`: This file provide a hook which fetch the `action` list.



## File Structure

### Fetcher
This file starts with a function called fetcher, which receives as a parameter the data needed to instantiate the SDK, as shown in the example:
```jsx
const fetcher = async (actionId: string) => {
  return devopnessApi.actions.getAction(actionId)
}
```
### Main function (hook)

The base structure of this hook always follow a pattern:


```jsx
const useAction = (actionId) => {

  const { data, error, isValidating } = useSWR(actionId, fetcher, options)
  return {
    data,
    isLoading: !error && !data?.data,
    isValidating: isValidating,
    isError: error,
  }
}

```
`useSWR` is receiving 3 parameters:

- `actionId`: a unique identifier (to reference a specific cache).
- fetcher: fetcher function (which is going to be called with the previous params.  
If the previous params is an `undefined` value this hook is going to be skipped and return the cached value).  
- Options: A object with specific config ([object's keys](https://swr.vercel.app/docs/options#options)).

### Consuming the hooks
Taking a page where we need to list items as example:
```jsx
  const {
    data,
    isLoading,
    isValidating,
    isError,
  } = useBreadcrumbState(useEnvironments(projectId))
```

Creating a pattern where we keep a redux state up to date about the application state, we send to the `useBreadcrumbState` hook all the data coming from our fetcher hook, `useEnvironments` in this case.
as `useBreadcrumbState` just set all the global state, it will return the same data which it received (the `return` value of our fetch hook).

P.S: At the first render `data` is going to be `undefined`.

# Breadcrumb
Once done the fetch data, we'll need to connect it to our breadcrumb, it can be mounted using SWR data instead of keeping using data fetched through redux.  
It will allow us to have a centralized place to consume this specific resource, avoiding duplicated call and permitting us to delete some pieces of code, so let's migrate a specific breadcrumb.

in `src/hooks/useNavigationOptions` inside `useNavigationOptions` it is being mounted all the breadcrumbs which have not yet been refactored, we can check all of them here:
```jsx

    setNavigationOptions([
      ...navigationOptionsEnvironments,
      ...navigationOptionsSourceProviders,
      ...navigationOptionsCloudProviders,
      ...navigationOptionsProjects,
      ...navigationOptionsServers,
      ...navigationOptionsApplications,
      ...navigationOptionsServices,
      ...navigationOptionsSshKeys,
      ...navigationOptionsCronJobs,
      ...navigationOptionsDaemons,
      ...navigationOptionsNetworkRules,
    ])
```
Each item here define the breadcrumb to all pages related to a resource (edit, add, list, detail).
Taking as example the `navigationOptionsProjects` item, we can see it mounting `/project` page and `/project/add` in a structure like this:

```jsx
  {
    regex: '/projects[/]?$',
    meta: {
      breadcrumbsStyle,
      breadcrumbs: [],
    },
  },
  {
    regex: '/projects/add[/]?$',
    meta: {
      breadcrumbsStyle,
      breadcrumbs: [],
      subcrumbs: [],
      submenuButtons: [],
    },
  }
```
it's possible to migrate all the options or do it just partially bringing to a new hook just the section of a specific page.  
Taking as a example, to migrate just the `/projects` it's needed to remove this code parte from `navigationOptionsProjects`:

```jsx
  {
    regex: '/projects[/]?$',
    meta: {
      breadcrumbsStyle,
      breadcrumbs: [],
    },
  }
```
Next we just need to create a new hook file for this this whole resource (if it still does not exist).  
This new hook must be created under `src/hooks/breadcrumb/` path and imported on `src/hooks/useBreadcrumbGeneration`, in this case we have theses changes in each file:

`src/hooks/breadcrumb/project`:
```jsx
//Function which return the value taken from src/hooks/useNavigationOptions
const getProjectBreadcrumb = () => {
  return {
    regex: '/projects[/]?$',
    meta: {
      breadcrumbsStyle,
      breadcrumbs: [],
    },
  }
}  
//A hook which set at redux global store the current breadcrumb
export const useProjectBreadcrumb = () => {

  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
      const routeOptions = getProjectBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      )
      if (currentOptions) {
        setBreadcrumb({ ...currentOptions, path: location.pathname })
      }
  }, [location])
}

```

And then it's just needed to call the created hook at `src/hooks/useBreadcrumbGeneration`:

```jsx
const useBreadcrumbGeneration = () => {
  const params = useParams()
  useProjectBreadcrumb(params || {}) // Calling the hook
  return null
}
```

#### Hook construction

In the previous example showing a reduced example of the created hook at `useProjectBreadcrumb`, now we are going deeper on what each line does.

this ook aim to call a function that abstract the logic taken from `useBreadcrumbOptions`, in order to do it we need to call some hooks to fetch API in order to get some data needed inside the breadcrumb such as profile, and then set the current breadcrumb as a global state on redux.  
To do it we need some checks to ensure that the breadcrumb is related to the current route, for instance:

```jsx
export const useDeploymentBreadcrumb = () => {

  const { profile } = useProfile()
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    if (profile) {
      //all the logic migrated from useNavigationOptions
      const routeOptions = getDeploymentBreadcrumb(profile)
      //check if the returned breadcrumb options is related to
      //the current route
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      )
      if (currentOptions) {
        //set current breadcrumb globally so it can be read anywhere
        setBreadcrumb({ ...currentOptions, path: location.pathname })
      }
    }
  }, [ profile])
  return null
}
```
P.S: All the code and structure inside `useNavigateOptions` is being migrated, we are aiming to have this huge file that deals with breadcrumb of all pages split into different files inside `src/hooks/breadcrumb` making it easier to maintain.


# Debt

### Route lib

Once again using redux to save the current path, to be accessed within the breadcrumb generation hooks, it was supposed to be accessible inside the breadcrumb hooks, as it is not possible because of a possible bug in the reach router lib, the workaround was to have this data saved in redux.  
After a possible refactoring to another router manager, this redux slice should be removed.  
This bug opens our eyes to the need of removing the lib replacing it with one that is still being maintained. The standard lib for managing routes is a [react-router](https://reactrouter.com/).

Reach-router and react-router were created and are maintained by the same authors, being reach router just a playground to test new features.  
Reach router is not recommended for new projects and it's no longer maintained
It's aimed to be a migration guide where following these steps and understanding the information contained here make it able to refactor an entire page, replacing the redux fetch data to the new SWR structure and mount the breadcrumb using that data.