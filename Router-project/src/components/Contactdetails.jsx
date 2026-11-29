import { useEffect, useState } from "react"
import Card from "./Card"

function Contactdetails() {
  // let data = JSON.parse(localStorage.getItem("user"))?.data ?? []

  let [user, setuser] = useState(JSON.parse(localStorage.getItem("user")))
  let [search, setsearch] = useState("orange")
  let [newUserData, setNewUserData] = useState([])
  function finder() {
    setNewUserData (user.data.filter((v, k) => {
      return v.name == search
    }))
    console.log(newUserData, newUserData.length);

  }

  useEffect(() => {
    console.log("hi");

    localStorage.setItem("user", JSON.stringify(user))

    let fuser = JSON.parse(localStorage.getItem("fuser"))
    let findindex = fuser.findIndex((v) => {
      return v.email == user.email
    })
    fuser.splice(findindex, 1, user)

    localStorage.setItem("fuser", JSON.stringify(fuser))
  }, [user])

  return (
    <>
      <input type="text" placeholder="search contact name" value={search} onChange={(e) => setsearch(e.target.value)} />
      <button onClick={finder}>search</button>
      <div style={{ display: "flex", gap: "20px", }}>
        {
          user?.data.length != 0 ? <>
            {
              newUserData.length == 0 ? <>
                {
                  user.data.map((v, k) => {


                    return <div key={k} style={{ background: "yellow", width: "200px", }}>

                      <Card v={v} k={k} />
                    </div>

                  })
                }

              </> : <>
                {
                  newUserData.map((v, k) => {
                    console.log(k, v);

                    return <div key={k} style={{ background: "yellow", width: "200px", }}>

                      <Card v={v} k={k} />
                    </div>

                  })
                }
              </>

            }
          </>
            : <>
              <p>nodata</p>
            </>
        }
      </div>
    </>
  )
}

export default Contactdetails 