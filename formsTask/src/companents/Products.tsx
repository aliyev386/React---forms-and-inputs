function Products() {
    return (
        <>
            <ul>
                <li>
                    <hr />
                    <div>
                        <img src="/image 51.jpg" alt="Menu Table" />
                        <div className="texts">
                            <p className="prTit">MENU Table</p>
                            <p className="desc">
                                To make your dining experience enjoyable, <br />
                                a proper dining table is essential.
                            </p>
                            <p className="price">34,000 rub.</p>
                            <div className="aTags">
                                <a href="#">Favorites</a>
                                <a href="#">Delete</a>
                            </div>
                        </div>
                        <div className="quantity">
                            <input type="number" value="1" />
                        </div>
                    </div>
                </li>

                <li>
                    <hr />
                    <div>
                        <img src="/image 51.png" alt="Nastan Sofa" />
                        <div className="texts">
                            <p className="prTit">NASTAN Sofa</p>
                            <p className="desc">
                                The model is distinguished by simple lines <br />
                                and forms, without any flashy <br />
                                decorative elements.
                            </p>
                            <p className="price">80,000 rub.</p>
                            <div className="aTags">
                                <a href="#">Favorites</a>
                                <a href="#">Delete</a>
                            </div>
                        </div>
                        <div className="quantity">
                            <input type="number" value="1" />
                        </div>
                    </div>
                </li>
            </ul>
        </>
    );
}

export default Products;
