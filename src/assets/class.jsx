import React from "react";
class Listclass extends React.component{
    arr=[
        {name:"sai",age:22},
        {name:"ram",age:25},
        {name:"adi",age:23}
    ]
    render(){
        console.log(this.arr)
        return(
            <>
            {
                this.arr.map((ele)=><h1>{ele.name}</h1>)
            }
            </>
        )
    }
}
export default Listclass