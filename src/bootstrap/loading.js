pc.script.createLoadingScreen((app) => {
    const createCss = () => {
        const css = `
            body {
                background-color: #000000ff;
            }

            #application-splash-wrapper {
                position: absolute;
                top: 0;
                left: 0;
                height: 100%;
                width: 100%;
                background-color: #000000ff;
            }

            #application-splash {
                position: absolute;
                top: calc(50% - 100px);
                width: 600px;
                left: calc(50% - 300px);
            }

            #application-splash img {
                width: 100%;
            }

            #progress-bar-container {
                margin: 20px auto 0 auto;
                height: 2px;
                width: 100%;
                background-color: #1d292c;
            }

            #progress-bar {
                width: 0%;
                height: 100%;
                background-color: #f60;
            }

            #instructions {
                margin-top: 30px;
                color: #ffffff;
                font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
                font-size: 16px;
                text-align: center;
                opacity: 0.8;
                letter-spacing: 0.5px;
            }

            @media (max-width: 480px) {
                #application-splash {
                    width: 170px;
                    left: calc(50% - 85px);
                }
            }
        `;

        const style = document.createElement('style');
        style.textContent = css;
        document.head.appendChild(style);
    };

    const showSplash = () => {
        const wrapper = document.createElement('div');
        wrapper.id = 'application-splash-wrapper';
        document.body.appendChild(wrapper);

        const splash = document.createElement('div');
        splash.id = 'application-splash';
        wrapper.appendChild(splash);
        splash.style.display = 'none';

        const logo = document.createElement('img');
        logo.src = `${ASSET_PREFIX}logo.png`;
        splash.appendChild(logo);
        logo.onload = () => {
            splash.style.display = 'block';
        };

        const container = document.createElement('div');
        container.id = 'progress-bar-container';
        splash.appendChild(container);

        const bar = document.createElement('div');
        bar.id = 'progress-bar';
        container.appendChild(bar);

        const instructions = document.createElement('div');
        instructions.id = 'instructions';
        instructions.innerHTML = '&bull; Press <b>W A S D</b> keys to walk <br> &bull; Use your <b>Mouse</b> to look around (click on the screen before)<br>&bull; Press <b>ESC</b> key to release the mouse pointer.<br> &bull; Press <b>F11</b> key to enter/exit full screen mode.';
        splash.appendChild(instructions);
    };

    const setProgress = (value) => {
        const bar = document.getElementById('progress-bar');
        if (bar) {
            value = Math.min(1, Math.max(0, value));
            bar.style.width = `${value * 100}%`;
        }
    };

    const hideSplash = () => {
        document.getElementById('application-splash-wrapper').remove();
    };

    createCss();
    showSplash();

    app.on('preload:end', () => {
        app.off('preload:progress');
    });
    app.on('preload:progress', setProgress);
    app.on('start', hideSplash);
});
