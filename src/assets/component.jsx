function    List(){
    let arr=[
        {name:"sai",age:22},
        {name:"abhi",age:25},
        {name:"ram",age:23},
    ];
    return(
        <>
         <h1>list render</h1>
         {
            // console.log(arr)
            // arr.forEach(ele=>{
            //     console.log(ele)
            // })
        //     arr.map(ele=>{
        //         return(
        //             <h1>{ele.name}</h1>
                    //         )
        //     })
        arr.map((ele,index)=><h1>{ele.name}</h1>)
         }
        </>
    )
}
export default List