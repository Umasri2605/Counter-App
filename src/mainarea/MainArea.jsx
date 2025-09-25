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
        <div className="border -1 m-2 p-2 border-secondary">
            <h3>Counter:{c}</h3>
            <button onClick={()=>{inc()}}>Increment</button>
            <button onClick={()=>{dec()}} style={{marginLeft:"7px"}}>Decrement</button>
            <button onClick={()=>{res()}} style={{marginLeft:"7px"}}>Reset</button>
        </div>
    )
}
export default Counter;