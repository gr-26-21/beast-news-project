"use client"

import * as React from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Card, CardContent } from "@/components/ui/card"

const sections = [
  {
    value: "popular",
    label: "Most Popular",
    title: "Popular News",
  },
  {
    value: "latest",
    label: "Latest",
    title: "Latest News",
  },
  {
    value: "recent",
    label: "Recently Visited",
    title: "Recently Visited",
  },
  {
    value: "editors",
    label: "Editors Choice",
    title: "Editors Choice",
  },
]

// SHOW
// News Article Model
// - author
// - title
// - text

// result await article

// News Feed w/ loading & error
// if loading return loading
// if error return error
// if no articles return no articles availebe

// return
// articles where mapped and the Card has a key (article.id)
// - get the article image, title, text, author, published date redirect article when click

// make a FrontTabsLine function that uses react to have activeTab, setActiveTab where react useState ("latest")
// also get a articles, setArticles react.useState<NewsArticle[]>([])
// get some loading and setloading where useState is true
// get error and setError going using useState("")

// make a arrow function to get react to useEffect to async function fetchNews with a const response await fetch technology news for example from the API
// if response isnt ok throw error could not load news
// const data lad where setArticles will have data.news or sum

// set error
// set loading false

// make a tabs and Tablists, Tabstriggers that get the different key and value of sections.value and label

// loading / coming soon
