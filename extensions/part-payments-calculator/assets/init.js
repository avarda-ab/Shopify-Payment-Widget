(async()=>{
    const config = window.avardaWidgetConfig || {}; // populated by widget.liquid
    const shop = config.shop;
    const serviceUrl = 'https://europe-west3-avarda-production-c3d2c.cloudfunctions.net/widgetToken';
    const avardaStageUrl = 'https://payment-widget.stage.avarda.com/cdn/payment-widget.js?ts=1691676899';
    const avardaProdUrl = 'https://payment-widget.avarda.com/cdn/payment-widget.js?ts=1691676899';
    if (shop) {
        const response = await fetch(`${serviceUrl}?shop=${shop}`);
        if (response.ok) {
            const data = await response.json();
            const widgetStyles = data.widgetStyles;
            const widgetJwt = data.token;
            const paymentId = data.paymentId;
            const test = data.test; // tokens are probably valid only in one environment
            //console.log('response ok', data);

            // https://docs.avarda.com/checkout-3/payment-widget/#initialise-payment-widget
            const tag = document.createElement('script');
            tag.setAttribute('async', 'true');
            tag.setAttribute('src', test ? avardaStageUrl : avardaProdUrl);
            tag.setAttribute('data-payment-id', paymentId);
            tag.setAttribute('data-widget-jwt', widgetJwt);
            tag.setAttribute('data-custom-styles', widgetStyles);
            document.body.appendChild(tag);
        }
    }
})();