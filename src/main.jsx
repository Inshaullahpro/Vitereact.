import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

function MyApp(){
  return(
    <div>
      <h1>Custom App</h1>
    </div>
  )
}


// const ReactElement = {
//     type: 'a',
//     props: {
//         href: 'http://google.com',
//         target: '_blank',
//     },
//     Children: 'Click me to visit google'
// }

const anotherElement = (
  <a href="https://google.com" target='_blank'>Visit google</a>
  
)

const anotherUser = "chai our react"

const reactElement = React.createElement(
  'a',
  {href:  'https://google.com', target: '_blank' },
  'click me to visit google',
  anotherUser

)




ReactDOM.createRoot(document.getElementById('root')).render(

   reactElement

);




// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import App from './App.jsx';

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <App/> 
//   </React.StrictMode>
// );
