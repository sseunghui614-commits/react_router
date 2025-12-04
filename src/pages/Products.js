import { Outlet, Route, Router, Routes, useNavigate } from "react-router-dom";
import Shoes from "./Shoes";
import Monitor from "./Monitor";
import Cup from "./Cup";

const Products = () => {
    const categories = ['신발', '모니터','머그컵'];
    const path = ['','monitor','cup'];
    const navigate = useNavigate(); //navigate 함수 생성
    const handleClick = (idx)=>{
        navigate(path[idx]);
    }
    return (
        <div id="products">
            {
                categories.map((item,idx)=>{
                    return <button 
                            key={idx} 
                            onClick={()=>{handleClick(idx)}}>
                            {item}
                            </button>
                })
            }
            <div className="items">
                <Outlet />
                
            </div>
        </div>
    )
}

export default Products
