function Game({ image, title, platform, rating }) {
    return (
        <div className="game">
            <img src={image} alt={title} />
            <div className="game-info">
                <h2>{title}</h2>
                <p>{platform}</p>
                <p>Rating: {rating}/5</p>
            </div>
        </div>
    );
}

export default Game;