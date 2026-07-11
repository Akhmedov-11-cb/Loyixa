function App() {

const routers = createBrowserRouter({
children: [








]
})

}

{
path: "/login",
element: <AuthLayout/>
children: [
{

index: true,
element: <LoginPage/>






},

],

{


path:"*",
element: <ErrorPage/>









}


return <RouterProvider router={routers}/>;





}
export default App;


