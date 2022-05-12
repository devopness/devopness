// import React, { useState, useCallback } from 'react'
// import { storiesOf } from '@storybook/react'
// import {
//   withKnobs,
//   text,
//   select,
//   button,
//   boolean,
// } from '@storybook/addon-knobs'

// import ViewDetails, { Details, DetailsItemTypes } from '.'
// import Loading from './Loading'

// const defaultData: Details[] = [
//   {
//     category: 'Environments',
//     items: [
//       {
//         label: 'Type environment',
//         value: 'Testing',
//         type: DetailsItemTypes.Text,
//       },
//       {
//         label: 'Name',
//         value: 'Devopness - ENV 1',
//         type: DetailsItemTypes.Text,
//       },
//     ],
//   },
//   {
//     category: 'Details',
//     items: [
//       {
//         label: 'Created at',
//         value: '2020-01-19 01:15:33',
//         type: DetailsItemTypes.Date,
//       },
//       {
//         label: 'Updated at',
//         value: '2020-02-19 14:15:33',
//         type: DetailsItemTypes.Date,
//       },
//     ],
//   },
// ]

// const Default = () => {
//   const [categories, setCategories] = useState(defaultData)

//   const removeCategory = useCallback(() => {
//     let newCategories = categories.filter(
//       (item, index) => index < categories.length - 1
//     )

//     if (categories.length > 0) {
//       setCategories(newCategories)
//     }
//   }, [categories])

//   const addCategory = useCallback(
//     (name) => {
//       const newData = categories
//       newData.push({
//         category: name,
//         items: [],
//       })

//       setCategories(newData)
//     },
//     [categories]
//   )

//   button('Remove Category', removeCategory)
//   const title = text('Category', 'Devopness - environment')
//   button('Add Category', () => addCategory(title))

//   const removeItemInCategory = useCallback(() => {
//     const lengthCategories = categories.length

//     const newCategories = categories.map((category, index) => {
//       if (index === lengthCategories - 1) {
//         category.items.pop()
//       }

//       return category
//     })

//     setCategories(newCategories)
//   }, [categories])

//   const addItemInCategory = useCallback(
//     (item, itemValue, itemType) => {
//       const lengthCategories = categories.length

//       const newItem = {
//         label: item,
//         value: itemValue,
//         type: itemType,
//       }

//       let changeLastCategory = categories.map((information, index) => {
//         if (index !== lengthCategories - 1) {
//           return information
//         }

//         information.items = [...information.items, newItem]

//         return information
//       })

//       setCategories(changeLastCategory)
//     },
//     [categories]
//   )

//   button('Remove item in category', removeItemInCategory)
//   let item = text('Item label', 'Type environment')
//   let itemValue = text('Item Value', 'Production')

//   const label = 'Item type'
//   const options = {
//     text: 'text',
//     url: 'url',
//     date: 'date',
//     bool: 'bool',
//   }

//   const defaultValue = 'text'
//   const itemType = select(label, options, defaultValue)

//   button('Add item in category', () =>
//     addItemInCategory(item, itemValue, itemType)
//   )

//   button('Add item with value Null', () =>
//     addItemInCategory(item, null, itemType)
//   )

//   return <ViewDetails data={categories} />
// }

// const LoadingSkeleton = () => {
//   let loadingActive = boolean('Loading controll', true)
//   return (
//     <>
//       {loadingActive && <Loading />}
//       {!loadingActive && <ViewDetails data={defaultData} />}
//     </>
//   )
// }

// storiesOf('Components/ViewDetails', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)
//   .add('Loading', () => <LoadingSkeleton />)

export {}
