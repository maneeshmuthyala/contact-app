import './index.css'
import { IoBookOutline ,IoSparklesOutline} from "react-icons/io5";

const Header = ()=>(
<div className='header'>
<div className='h-mini'>
<IoBookOutline size={40}/>
<h1>Contact Book</h1>
<IoSparklesOutline size={40}/>
</div>
<p>Organize and manage your contacts with ease. Add, view, and delete with a beautiful, responsive interface.</p>
</div>
)
export default Header