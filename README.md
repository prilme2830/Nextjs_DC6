This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

1. WHY DO WE NEED TO AWAIT PARAMS IN NEXT.JS 16?
    - because params can be asynchronous and await allows us to get the actual values
2. When does loading.tsx show, and when does error.tsx show?
    - loading.tsx shows the page is loading or waiting, while error show the error occurred after rendering
3. Why must error.tsx start with "use client"?
    - because the error.tsx components should be rendered on the client-side


1. The file that has use client is the favoriteButton file 
2. it displays the content
3. the use client is error because use client can be use in client component
4. yes, because the favorite is only stored on reacts useState and it is not save on localStorage or database


Performance Task: 
1. The files that are client components are search box and favorite button because they are using useState and handle user interactions
2. It does not need useclient because it only displays project data from the server and it passes to the search component.
3. The server page passes the project list to the search box through props using projects={projects}.