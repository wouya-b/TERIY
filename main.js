/* --- Style de la Barre de Recherche Vols --- */

.flight-search-bar {
    background-color: #ffffff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
    margin-bottom: 30px;
    text-align: center;
}

.flight-search-bar h2 {
    color: #0000a0; /* Bleu marine, couleur courante dans l'aviation */
    margin-bottom: 15px;
}

.flight-type-selector {
    margin-bottom: 20px;
}

.flight-type-selector label {
    margin: 0 15px;
    font-weight: 600;
}

.flight-inputs {
    display: flex;
    flex-wrap: wrap; 
    gap: 10px; 
    justify-content: center;
    margin-bottom: 15px;
}

.flight-inputs input,
.flight-inputs select {
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 1em;
    flex-grow: 1; 
    min-width: 150px;
}

.search-button {
    background-color: #0000a0; 
    color: white;
    border: none;
    padding: 12px 30px;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
    transition: background-color 0.3s;
}

.search-button:hover {
    background-color: #000077;
}


/* --- Style des Cartes de Vols (Résultats) --- */

.flight-results h3 {
    margin-bottom: 20px;
    border-bottom: 2px solid #eee;
    padding-bottom: 10px;
}

.flight-card {
    display: flex; 
    justify-content: space-between;
    align-items: center;
    background-color: white;
    margin-bottom: 15px;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.flight-summary {
    text-align: left;
    flex-grow: 1;
}

.flight-route {
    font-size: 1.2em;
    font-weight: bold;
    color: #008080;
    margin-bottom: 5px;
}

.flight-time, .flight-duration {
    color: #555;
    font-size: 0.9em;
}

.flight-details {
    text-align: right;
}

.airline {
    font-weight: 600;
    color: #333;
    margin-bottom: 5px;
}

.flight-price {
    font-size: 1.5em;
    font-weight: bold;
    color: #a00000; /* Prix en rouge foncé */
    margin: 5px 0;
}

.booking-button {
    background-color: #ff9900;
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
    margin-top: 5px;
}

/* Media Query pour les petits écrans (mobile) */
@media (max-width: 768px) {
    .flight-card {
        flex-direction: column; 
        align-items: flex-start;
    }
    .flight-details {
        text-align: left;
        margin-top: 10px;
    }
}