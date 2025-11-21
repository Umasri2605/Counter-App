import React from "react"
function Counter(){
    // state
    var [c,setc]=React.useState(0);

    // action
    function inc(){
    //   setc(c+1);
    setc((currentval)=>{
        return currentval+1;
    })
      }
     function dec(){
    //  setc(c-1)
    setc((currentval)=>{
        return currentval-1;
    })  
      }
      function res(){
    //     setc(0);
    setc((currentval)=>{
        return 0;
    });
     }

    //ui
    return(
        <div className="border -1 m-4 p-5 border-secondary">
            <h3>Count:{c}</h3>
            <button className="btn btn-success bg-success-subtle text-dark" onClick={()=>{inc()}}>Increment</button>
            <button className="btn btn-danger bg-danger-subtle text-dark" onClick={()=>{dec()}} style={{marginLeft:"7px"}}>Decrement</button>
            <button className="btn btn-warning bg-warning-subtle"  onClick={()=>{res()}} style={{marginLeft:"7px"}}>Reset</button>
        </div>
    )
}
export default Counter;