import React,{ useState }from"react";
const ReviewsTabs=()=>{
  const[reviews, setReviews]=useState([
    {id:1,name:"moataz",rating:5,comment:"Great!",date:"2025-9-5"},
    {id:2,name:"nabil",rating:4,comment:"Good.",date:"2025-3-26"},
    {id:3,name:"omar",rating:3,comment:"Okay.",date:"2023-5-1"},
    {id:4,name:"yousf",rating:3,comment:"Okay.",date:"2020-8-22"}
  ]);
  const[tab,setTab]=useState("all");
  const[form,setForm]=useState({name:"",rating:5,comment:"" });
  const[showForm,setShowForm]=useState(false);
  const filtered=
    tab==="all"?reviews:reviews.filter((r)=>r.rating===+tab);
  const submit=(e)=>{
    e.preventDefault();
    if (!form.name||!form.comment)return;
    const d=new Date();
    const newReview={
      id:reviews.length+1,
      ...form,
      date:`${d.getDate()}/${d.getMonth()+ 1}/${d.getFullYear()}`,
    };
    setReviews([newReview,...reviews]);
    setForm({name:"",rating:5,comment:"" });
    setShowForm(false);
  };
  return (
    <div style={{maxWidth:"600px",margin:"20px auto",fontFamily:"Arial"}}>
      <h2>reviews</h2>
      <button onClick={()=>setShowForm(!showForm)}>
        {showForm?"Cancel":"Add Review"}
      </button>
      {showForm&&(
        <form onSubmit={submit} style={{ marginTop: "10px"}}>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e)=>setForm({...form,name:e.target.value})}
          />
          <select
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: +e.target.value })}
          >
            {[5,4,3,2,1].map((n)=>(
              <option key={n}value={n}>
                {n}Stars
              </option>
            ))}
          </select>
          <textarea
            placeholder="Comment"
            value={form.comment}
            onChange={(e)=>setForm({...form,comment:e.target.value})}
          />
          <button type="submit">Send</button>
        </form>
      )}
      <div style={{marginTop:"15px"}}>
        <button onClick={()=>setTab("all")}>all({reviews.length})</button>
        {[5,4,3,2,1].map((n)=>(
          <button key={n}onClick={()=>setTab(String(n))}>
            {n}★({reviews.filter((r)=>r.rating===n).length})
          </button>
        ))}
      </div>
      <div style={{marginTop:"20px"}}>
        {filtered.length===0?(
          <p>no reviews</p>
        ):(
          filtered.map((r)=>(
            <div
              key={r.id}
              style={{
                border:"1px solid #ccc",
                padding:"10px",
                marginBottom:"10px",
              }}
            >
              <b>{r.name}</b>({r.rating}★)-{r.date}
              <p>{r.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default ReviewsTabs;