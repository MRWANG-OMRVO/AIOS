# Page Routing

## Purpose

Define page routing relationships for the Official Website application.

This document defines route logic only. It does not define URLs, UI components, implementation code, or deployment behavior.

## Route Types

| Route Type | Meaning |
|---|---|
| Primary Route | Route from Primary Navigation. |
| Secondary Route | Contextual route inside a page group. |
| Footer Route | Persistent route from footer navigation. |
| Utility Route | Search, language, contact, downloads, or external conversion route. |
| Internal Link Route | Content-driven page-to-page route. |
| External Route | Route to approved external destination, such as Amazon Purchase. |

## Page Routing Table

| Page | Entry Routes | Exit Routes |
|---|---|---|
| Home | Primary Route, Footer Route, Search Results. | Brand Story, About OMRVO, Products, Technology, Quality & Compliance, Blog / News, Help Center, Downloads, Contact. |
| About OMRVO | Primary Route, Footer Route, Internal Link Route. | Brand Story, Quality & Compliance, Technology, Products, Contact. |
| Brand Story | Primary Route, Secondary Route, Internal Link Route. | Technology, Products, Quality & Compliance, Blog / News. |
| Products | Primary Route, Secondary Route, Internal Link Route, Search Results. | Product Detail, Technology, Quality & Compliance, Downloads, FAQ, Contact. |
| Product Detail | Products, Blog / News Detail, Help Article, FAQ, Search Results. | Amazon Purchase, Downloads, FAQ, Help Center, Contact, Related Content. |
| Technology | Primary Route, Secondary Route, Internal Link Route, Search Results. | Products, Product Detail, Quality & Compliance, Blog / News, Help Center. |
| Quality & Compliance | Primary Route, Secondary Route, Footer Route, Search Results. | Technology, Products, Product Detail, Downloads, FAQ, Contact. |
| Blog / News | Primary Route, Footer Route, Search Results. | Blog / News Detail, Product Detail, Technology, Help Center. |
| Blog / News Detail | Blog / News, Search Engine, Search Results, Internal Link Route. | Related Product, Product Detail, Technology, Help Center, FAQ, Downloads. |
| Help Center | Primary Route, Footer Route, Utility Route, Search Results. | Help Article, FAQ, Downloads, Product Detail, Contact. |
| Help Article | Help Center, Search Results, Internal Link Route. | FAQ, Downloads, Product Detail, Contact. |
| FAQ | Help Center, Product Detail, Footer Route, Search Results. | Help Center, Product Detail, Downloads, Contact. |
| Downloads | Primary Route, Footer Route, Utility Route, Search Results. | Download Detail, Product Detail, Help Center, FAQ, Contact. |
| Download Detail | Downloads, Product Detail, Help Article, Search Results. | Downloads, Product Detail, Help Center, Contact. |
| Contact | Primary Route, Footer Route, Utility Route, Internal Link Route. | Home, Products, Help Center, FAQ, Downloads. |
| Privacy Policy | Footer Route. | Home, Contact, Terms of Service. |
| Terms of Service | Footer Route. | Home, Contact, Privacy Policy. |
| Search Results | Utility Route. | Blog / News Detail, Product Detail, Help Article, FAQ, Downloads, Knowledge Page reserved. |
| Knowledge Page, reserved | Search Results, Future AI Knowledge route. | Related Content, Product Detail, Blog / News Detail, Help Article, FAQ, Downloads. |

## Amazon Purchase Route

Amazon Purchase is an approved external conversion route from Product Detail.

It is not a website page, transaction system, checkout system, database, automation, or customer portal.

## Route Reference Rule

Routes may only connect pages whose content references are approved through:

1. Product Repository.
2. Brand Repository.
3. Digital Asset Repository.
4. Product Library.
5. Brand Library.
6. Digital Asset Library.

## Route Boundary

Page routing must not modify Website Information Architecture V1, Website Content Architecture V1, Repository, Library, Digital Asset, or AIOS Foundation.

Page routing must not add Layer, Framework, Engine, Workflow, Capability, Automation, or Agent.

