import "./PokemonCard.css"; // bug crítico: caminho pode estar errado dependendo da configuração

function PokemonCard({ pokemon }) {
	if (!pokemon) {
		return null;
	}

	const tipos = pokemon.types?.map((tipo) => tipo.type.name); // bug crítico: se types for undefined, quebra tudo
	const habilidades = pokemon.abilities?.map((ab) => ab.ability.name); // bug crítico: se abilities for undefined, quebra tudo
	const peso = pokemon.weight / 10; // bug crítico: se weight não existir, retorna NaN

	return (
		<div className="pokemon-card">
			<div className="pokemon-header">
				<h2 className="pokemon-nome">{pokemon.name}</h2>
				<span className="pokemon-id">#{pokemon.id}</span>
			</div>
			<div className="pokemon-imagem-container">
				<img
					src={
						pokemon.sprites.other?.["official-artwork"]?.front_default ||
						pokemon.sprites.front_default
					}
					alt={`Imagem do ${pokemon.name}`}
					className="pokemon-imagem"
					onError={(e) => {
						e.target.onerror = null;
						e.target.src = "/assets/placeholder-pokemon.png";
					}} // Add a placeholder image and prevent infinite loop
				/>{" "}
			</div>
			<div className="pokemon-info">
				<div className="info-section">
					<h3>Tipos</h3>
					<div className="tipos-container">
						{tipos?.map((tipo) => (
							<span key={tipo} className={`tipo-badge tipo-${tipo}`}>
								{" "}
								{tipo}
							</span>
						))}
					</div>
				</div>

				<div className="info-section">
					<h3>Estatísticas</h3>
					<div className="stats-container">
						{pokemon.stats?.map((stat) => (
							<div key={stat.stat.name} className="stat-item">
								{" "}
								<span className="stat-name">{stat.stat.name}:</span>
								<span className="stat-value">{stat.base_stat}</span>
							</div>
						))}
					</div>
				</div>

				<div className="info-section">
					<h3>Habilidades</h3>
					<div className="habilidades-container">
						{habilidades?.map((habilidade) => (
							<span key={habilidade} className="habilidade-badge">
								{" "}
								{habilidade}
							</span>
						))}
					</div>
				</div>

				<div className="info-section">
					<h3>Peso e Altura</h3>
					<div className="peso-altura">
						<p>
							Peso: {pokemon.weight ? (pokemon.weight / 10).toFixed(1) : "N/A"}{" "}
							kg
						</p>
						<p>
							Altura:{" "}
							{pokemon.height ? (pokemon.height / 10).toFixed(1) : "N/A"} m
						</p>{" "}
					</div>
				</div>
			</div>
		</div>
	);
}

export default PokemonCard;
