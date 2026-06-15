import React, { Children } from 'react'

export default function ProtectedRoute(props) {
    const isLogin = localStorage.getItem("token")
    if(isLogin){
        return props.children
    }
  return (
    <div>
      <h1>Please login first</h1>
      <h2>did u login</h2>
    </div>
  )
}
// props={Children}
// props={adddoctor}
