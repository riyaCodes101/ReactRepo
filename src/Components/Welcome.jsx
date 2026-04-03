import React from 'react'

// export const Welcome = () => {
//   return (
//     <div>
//       <h1>Riya Sharma</h1>
//     </div>
//   )
// }
// export default Welcome

// function Welcome(props) {
//   return <h1>my name is {props.name} and my age is {props.age} </h1>;
// }

// export default Welcome;
function Welcome({name,age}){
  return (
    <div>
      Name: {name}, Age: {age}
    </div>
  );
}
export default Welcome;