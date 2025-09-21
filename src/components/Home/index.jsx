import { Component } from "react";
import Header from "../Header";
import { IoPersonAddOutline } from "react-icons/io5";
import { GoPeople } from "react-icons/go";
import { AiOutlineMail } from "react-icons/ai";
import { MdOutlineLocalPhone, MdDeleteOutline } from "react-icons/md";

import './index.css'

class Home extends Component{
    state = {
        name : '',
        email: '', 
        phone :'',
        errors : {},
        data :[]
    }
componentDidMount(){
    this.renderContacts();
}

   renderContacts = async()=>{
    const url = 'https://contact-app-backend-1-o7fr.onrender.com/contacts';
    const options = {
        method: 'GET',
    }
    const response = await fetch(url, options);
    const dt = await response.json();
    this.setState({data:dt});
   }

handleDelete = async (id) => {
    try {
      const response = await fetch(`https://contact-app-backend-1-o7fr.onrender.com/contacts/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        this.setState((prevState) => ({
          data: prevState.data.filter((contact) => contact.id !== id),
        }));
      } else {
        console.error("Failed to delete contact");
      }
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };

validateForm = ()=>{
    const {name, email, phone} = this.state 
    const errors = {};

    if(!name.trim()){
        errors.name = 'Full Name is required';
    }
    else if(name.length <3){
        errors.name = 'Full Name must be 3 characters'
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if(!email){
        errors.email = "Email is Required";
    }
    else if(!emailRegex.test(email)){
        errors.email = "Invalid email format";
    }

    const phoneRegex = /^\d{10}$/;
    if(!phone){
        errors.phone = "Phone Number is required";
    }
    else if(!phoneRegex.test(phone)){
        errors.phone = "Phone Number must be exactly 10 digits";
    }
    this.setState({errors});
    return Object.keys(errors).length === 0;
}

handleChange = e=>{
    this.setState({[e.target.id]: e.target.value});
}


handleSubmit = async (e) => {
    e.preventDefault();
    if (this.validateForm()) {
      const { name, email, phone } = this.state;

      try {
        const response = await fetch("https://contact-app-backend-1-o7fr.onrender.com/contacts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, phone })
        });

        if (response.ok) {
          alert("Contact added successfully!");
          this.setState({ name: '', email: '', phone: '', errors: {} });
        } else {
          alert("Failed to add contact");
        }
         this.renderContacts();
      } catch (error) {
        console.error("Error adding contact:", error);
        alert("Error connecting to server");
      }
    }
  }
    render(){
         const {name, email, phone, errors , data} = this.state 
        return (
            <>
            <div className="home-cont">
                <Header/>
                <div className="h-mini">
                   <IoPersonAddOutline size={25} color="#A836F7"/>
                   <h1 className="add">Add New Contact</h1>
                </div>
                <form onSubmit={this.handleSubmit}>
                    <div className="in-mr">
                    <label htmlFor="name" className="lb">Full Name</label><br/>
                    <input id="name" className="in" placeholder="Enter Full Name" value={name} onChange={this.handleChange}/>
                    {errors.name && <p>{errors.name}</p>}
                    </div>
                    <div className="in-mr">
                    <label htmlFor="email" className="lb">Email Address</label><br/>
                    <input id="email" className="in" placeholder="Enter Email Address" value={email} onChange={this.handleChange}/>
                     {errors.email && <p>{errors.email}</p>}
                    </div>
                    <div className="in-mr">
                    <label htmlFor="phone" className="lb">Phone Number</label><br/>
                    <input id="phone" className="in" placeholder="Enter Phone Number" value={phone} onChange={this.handleChange}/><br/>
                     {errors.phone && <p>{errors.phone}</p>}
                    </div>
                    <button className="butn" type="submit">Add Contact</button>
                </form> 
            </div>
            <div className="contacts">
            <div className="h-mini">
               <GoPeople size={25} color="#A836F7"/>
               <h1 className="add">Your Contacts</h1>
            </div>
            <div className="list-con">
          {
            data.map(each =>(
                <div className="ind-cont">
                    <div className="ind-nm"> 
                        <GoPeople/>
                        <p className="para">{each.name}</p>
                        <MdDeleteOutline
                  className="d-butn"
                  onClick={() => this.handleDelete(each.id)}
                  style={{ cursor: "pointer", marginLeft: "10px" }}
                />
                    </div>
                    <div className="ind-nm"> 
                        <AiOutlineMail/>
                        <p className="para">{each.email}</p>
                    </div>
                     <div className="ind-nm"> 
                        <MdOutlineLocalPhone/>
                        <p className="para">{each.phone}</p>
                    </div>
                </div>
            ))
          }
</div>
        </div>
        </>
        )
    }
}
export default Home