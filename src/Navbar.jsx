function Navbar({count}){

return(

<nav
className=
"navbar navbar-dark bg-dark rounded mb-4"
>

<div
className=
"container-fluid"
>

<span
className=
"navbar-brand"
>

🎓 Student CRUD

</span>

<span
className=
"text-white"
>

Total Students:
{count}

</span>

</div>

</nav>

);

}

export default Navbar;