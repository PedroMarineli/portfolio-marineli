const Projects = () => {
    return (
        <div className="min-h-screen flex flex-col items-center p-8 gap-4 justify-center">
            <h1 className="self-center text-4xl my-4 md:self-start">Projetos</h1>
            <div className="carousel carousel-center rounded-box w-full space-x-10">
                <div className="card bg-base-200  w-96 shadow-sm carousel-item">
                    <figure>
                        <img
                            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                            alt="Shoes"
                        />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Card Title</h2>
                        <p>
                            A card component has a figure, a body part, and inside body there are title and actions parts
                        </p>
                        <div className="flex flex-row gap-2 justify-end">
                            <div className="card-actions">
                                <button className="btn btn-primary">Github</button>
                            </div>
                            <div className="card-actions">
                                <button className="btn btn-primary">Demo video</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-96 shadow-sm carousel-item">
                    <figure>
                        <img
                            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                            alt="Shoes"
                        />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Card Title</h2>
                        <p>
                            A card component has a figure, a body part, and inside body there are title and actions parts
                        </p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-primary">Buy Now</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-96 shadow-sm carousel-item">
                    <figure>
                        <img
                            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                            alt="Shoes"
                        />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Card Title</h2>
                        <p>
                            A card component has a figure, a body part, and inside body there are title and actions parts
                        </p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-primary">Buy Now</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-96 shadow-sm carousel-item">
                    <figure>
                        <img
                            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                            alt="Shoes"
                        />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Card Title</h2>
                        <p>
                            A card component has a figure, a body part, and inside body there are title and actions parts
                        </p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-primary">Buy Now</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-96 shadow-sm carousel-item">
                    <figure>
                        <img
                            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                            alt="Shoes"
                        />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Card Title</h2>
                        <p>
                            A card component has a figure, a body part, and inside body there are title and actions parts
                        </p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-primary">Buy Now</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-96 shadow-sm carousel-item">
                    <figure>
                        <img
                            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                            alt="Shoes"
                        />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Card Title</h2>
                        <p>
                            A card component has a figure, a body part, and inside body there are title and actions parts
                        </p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-primary">Buy Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Projects;