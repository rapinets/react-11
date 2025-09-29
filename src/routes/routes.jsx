import ProductsForm from "@/components/products/ProductsForm";
import MainLayout from "@/layouts/MainLayout";
import SimpleLayout from "@/layouts/SimpleLayout";
import Home from "@/pages/Home";
import Page404 from "@/pages/page404/Page404";
import Posts from "@/pages/Posts";
import Products from "@/pages/Products";
import { createBrowserRouter } from "react-router";

export const routes = [
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
        handler: {
          title: 'Home'
        }
      },
      {
        path: 'products',
        Component: Products,
        handler: {
          title: 'Products'
        }
      },
      {
        path: 'products-form',
        Component: ProductsForm
      },
      {
        path: 'posts',
        Component: Posts,
        handler: {
          title: 'Posts'
        }
      }
    ]
  },
  {
    Component: SimpleLayout,
    children: [
      {
        path: '*',
        Component: Page404
      }
    ]
  }
]

const router = createBrowserRouter(routes)
export default router