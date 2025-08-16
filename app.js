const parent = React.createElement(
    'div',
    { id: 'parent' },
    React.createElement(
        'div',
        { id: 'child' },
        [React.createElement('h1',null,'Hello i am heading1', React.createElement('h2',null,'Hello i am heading2'))]
    )
);

const heading = React.createElement(
            'h1',
            { className: 'heading' },
            'Hello React!'
        );

        console.log(heading); //object
        const root = ReactDOM.createRoot(document.getElementById('root'));
        //root.render(heading); 
        root.render(parent); //rendering parent