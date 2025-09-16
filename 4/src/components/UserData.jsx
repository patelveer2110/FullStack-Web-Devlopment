import { useEffect, useState } from "react";

const UserData = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

    useEffect(() => {
    }, [firstName, lastName])

    return (
        <div>
            <div>

                <div>

                    <span>First Name : </span>
                    <input type="text" onChange={(e) => setFirstName(e.target.value)} />
                </div>
                <div>
                    <span>Last Name : </span>
                    <input type="text" onChange={(e) => setLastName(e.target.value)} />
                </div>
            </div>


            <p>First Name :  {firstName}</p>
            <p>Last Name :  {lastName}</p>

        </div>
    )
}

export default UserData;