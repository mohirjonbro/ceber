  import React from 'react';
  import './Home.css';
  import { FiSmartphone, FiCamera, FiHeadphones } from "react-icons/fi";
  import { BsWatch } from "react-icons/bs";
  import { HiOutlineComputerDesktop } from "react-icons/hi2";
  import { LuGamepad } from "react-icons/lu";
  import { Link } from 'react-router-dom';

  import Product from '../../mock/jsx/Product';
  import Product2 from '../../mock/jsx/Product2';
  import Product3 from '../../mock/jsx/Product3/Product3';

  const Home = () => {
    return (
      <div className='Home'>
        <div className="five-sections">

          <div className="iphonePro">
            <p>Pro.Beyond.</p>
            <h1>IPhone 14 Pro</h1>
            <h2>Created to change everything for the better. For everyone</h2>
            <button>Shop Now</button>

            <div className="imgIphonePro">
              <img src="https://olcha.uz/image/700x700/products/2022-07-13/apple-iphone-14-pro-64964-3.jpeg" alt="Iphonepro" />
            </div>
          </div>

          <div className="playstation">
            <h1>Playstation 5</h1>
            <p>Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O will redefine your PlayStation experience.</p>

            <div className="imgPlaystation">
              <img src="https://cdn.dsmcdn.com/mnresize/420/620/ty1544/product/media/images/ty1542/prod/QC/20240914/00/ec6cbc70-9c1d-39cc-9c6f-d31fb07d2f63/1_org_zoom.jpg" alt="playstation5" />
            </div>
          </div>

          <div className="macBook">
            <h1>MacBook Air</h1>
            <p>The new 15-inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display.</p>

            <button>Shop now</button>

            <div className="imgMacbook">
              <img src="https://uptrend.uz/wp-content/uploads/2024/07/macbook-1-1080x810.png" alt="MacBook" />
            </div>
          </div>

          <div className="visionPro">
            <h1>Apple Vision Pro</h1>
            <p>An immersive way to experience entertainment</p>

            <div className="imgVision">
              <img src="https://www.apple.com/newsroom/images/media/introducing-apple-vision-pro/Apple-WWDC23-Vision-Pro-glass-230605_big.jpg.large.jpg" alt="Vision Pro" />
            </div>
          </div>

          <div className="airpods">
            <h1>Apple AirPods Max</h1>
            <p>Computational audio. Listen, it's powerful</p>

            <div className="img">
              <img src="https://grokholsky.com/uploads/products/590-590/66c9d10935867-2024-08-24-03-24-41.webp" alt="Airpods Max" />
            </div>
          </div>

        </div>

        <Link to="/product_page">
          <div className="category">
            <div className="category-card">
              <div className="icon"><FiSmartphone /></div>
              <p>Phones</p>
            </div>

            <div className="category-card">
              <div className="icon"><BsWatch /></div>
              <p>Smart Watches</p>
            </div>

            <div className="category-card">
              <div className="icon"><FiCamera /></div>
              <p>Cameras</p>
            </div>

            <div className="category-card">
              <div className="icon"><FiHeadphones /></div>
              <p>Headphones</p>
            </div>

            <div className="category-card">
              <div className="icon"><HiOutlineComputerDesktop /></div>
              <p>Computers</p>
            </div>

            <div className="category-card">
              <div className="icon"><LuGamepad /></div>
              <p>Gaming</p>
            </div>
          </div>
        </Link>

        <Product />
        <Product2 />
        <Product3 />

        <div className="sale">
          <h1>Big Summer Sale</h1>
          <p>Commodo fames vitae vitae leo mauris in. Eu consequat.</p>
        </div>
      </div>
    );
  }

  export default Home;