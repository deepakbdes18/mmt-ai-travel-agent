// Start the prototype. ?start=<name> opens one screen directly; see the README for the names.
const start = new URLSearchParams(location.search).get('start') || 'home';
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Component, { start }));
