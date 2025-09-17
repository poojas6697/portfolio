import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState('');
   useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((data) => data.json())
    .then((response) => setUsers(response))
    .then((error) => console.log(error));
  });

  return(
    <div>
      <h3>List of users</h3>
    {
      
      users.map((user) => {
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Address : {user.address.street} {user.address.suite} {user.address.city} {user.address.zipcode}</p>
          <p>Company: {user.company.name}</p>
        </div>
      })
    }
  
    </div>
  )
}
export default Users;