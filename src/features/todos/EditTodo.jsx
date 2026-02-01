import { useState } from "react";
import { useDispatch,useSelector } from "react-redux";
import { useNavigate,useParams } from "react-router";
import { updatetodo } from "../../store/todosreducer";

export default function UpdateTodo(){
    
    const {id} = useParams();
    const currentuser = useSelector((state)=> state.users.users.find((user)=>user.id === parseInt(id)))
    const [name,setName] = useState(currentuser ?.name || '');
    const [email,setEmail] = useState(currentuser ?.email || '');
    const dispatch = useDispatch();
    const navigate = useNavigate();


    const submitHandler = (e)=>{
        e.preventDefault();

        dispatch(updatetodo({id:parseInt(id),name,email}))
        .unwrap()
        .then(()=>{
            navigate('/')
        });

    }

    if(!currentuser) return <p>User Not Found</p>

    return(
        <div>
            <h3>Edit User</h3>
            <form onSubmit={submitHandler}>
                <input type="text" placeholder="Enter Your name" value={name} onChange={(e)=>setName(e.target.value)} />
                <input type="checkbox" placeholder="Enter Your email" value={email} onChange={(e)=>setEmail(e.target.value)} />
                <button type="submit">Update</button>
            </form>
        </div>
    )
}
