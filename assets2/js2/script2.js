let log = new Log(document.querySelector('.log'));

let country = new country1('Polônia');
let rival = new Russia();

const stage = new Stage(
    country,
    rival,
    document.querySelector('#country'),
    document.querySelector('#rival'),
    log,
);

stage.start();