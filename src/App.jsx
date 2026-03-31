import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./component/Banner";
import Card from "./component/Card";
import NavBar from "./component/NavBar";
import Cart from "./component/Cart";
import Footer from "./component/Footer";
 

const getData = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

function App() {
  const getDataPromise = getData();
  const [activeTab, setActiveTab] = useState('Model')
  const [carts, setCarts] = useState([])
 
 
  return (
    <div>
      <NavBar carts={carts}/>
      <Banner />

       
      <div className="tabs tabs-box justify-center bg-transparent py-10">
        <input
          type="radio"
          name="my_tabs_1"
          className="tab w-40 rounded-full"
          aria-label="Model"
          defaultChecked
          onClick={() => setActiveTab('Model')}
        />
        <input
          type="radio"
          name="my_tabs_1"
          className="tab w-40 rounded-full"
          aria-label="Cart"
           onClick={() => setActiveTab('Cart')}
        />
         
      </div>

      <Suspense fallback={<p>loading...</p>}>
        {activeTab === 'Model' && <Card getDataPromise={getDataPromise} carts={carts} setCarts={setCarts}></Card>}
      </Suspense>


     {activeTab === 'Cart' && <Cart carts={carts} setCarts={setCarts}/>}

     <Footer/>

    </div>
  );
}

export default App;
