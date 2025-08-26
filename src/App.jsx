import { useRef, useLayoutEffect } from 'react';

function App() {
  const tempDiv = document.createElement('div');
  const scriptContent =
    '<script type="text/javascript">if (typeof iyziInit == \'undefined\') {var iyziInit = {currency:"TRY",token:"d5dbc6b1-e8bd-4cec-b885-58cdc7316636",price:19.99,pwiPrice:19.99,shippingDiscountAmount:null,locale:"tr",baseUrl:"https://sandbox-api.iyzipay.com", merchantGatewayBaseUrl:"https://sandbox-merchantgw.iyzipay.com", consumerGatewayBaseUrl:"https://sandbox-consumerapigw.iyzipay.com", registerCardEnabled:false,bkmEnabled:false,bankTransferEnabled:false,bankTransferTimeLimit:{"value":5,"type":"day"},bankTransferRedirectUrl:"",bankTransferCustomUIProps:{},campaignEnabled:false,campaignMarketingUiDisplay:{},campaignMarketingUiDisplayV2:{"mobile":{"cardTabContent":"https://sandbox-static.iyzipay.com/marketing-display/campaign_M_C_v_1754637545492.png","gsmCheckContent":"https://sandbox-static.iyzipay.com/marketing-display/campaign_M_G_v_1754637545949.png","pwiTabContent":"https://sandbox-static.iyzipay.com/marketing-display/campaign_M_P_v_1754637545797.png"},"desktop":{"cardTabContent":"https://sandbox-static.iyzipay.com/marketing-display/campaign_D_C_v_1754637546014.png","gsmCheckContent":"https://sandbox-static.iyzipay.com/marketing-display/campaign_D_G_v_1754637546164.png","pwiTabContent":"https://sandbox-static.iyzipay.com/marketing-display/campaign_D_P_v_1754637546098.png"}},paymentSourceName:"",plusInstallmentResponseList:null,payWithIyzicoSingleTab:false,payWithIyzicoSingleTabV2:false,payWithIyzicoOneTab:false,mixPaymentEnabled:true,creditCardEnabled:true,bankTransferAccounts:[],userCards:[],fundEnabled:false,memberCheckoutOtpData:{},force3Ds:false,isSandbox:true,storeNewCardEnabled:true,paymentWithNewCardEnabled:true,enabledApmTypes:[],payWithIyzicoUsed:false,payWithIyzicoEnabled:false,payWithIyzicoCustomUI:{},buyerName:"Peter",buyerSurname:"Kanini",merchantInfo:"",merchantName:"Sandbox Merchant Name - 3408275",cancelUrl:"",buyerProtectionEnabled:false,hide3DS:true,gsmNumber:"+905545545512",email:"skipperr254@gmail.com",checkConsumerDetail:{},subscriptionPaymentEnabled:true,disabledCardStorageInfoCheckbox:false,ucsEnabled:true,fingerprintEnabled:false,payWithIyzicoFirstTab:false,creditEnabled:false,payWithIyzicoLead:false,zeroAuth:false,goBackUrl:"",customMerchantName:"",useCurrencySymbol:false,quickPwiEnabled:false,quickPwiNewCardEnabled:false,onlyQuickPwiView:false,consumerCardList:[],isForeignNumber:false,agreementCheckedByDefault:true,metadata : {"debitCardAllowed":"false"},createTag:function(){var iyziJSTag = document.createElement(\'script\');iyziJSTag.setAttribute(\'src\',\'https://cdnsandbox.iyzipay.com/checkoutform/v2/bundle.js?v=1850323636123\');document.head.appendChild(iyziJSTag);}};iyziInit.createTag();}</script><script type="text/javascript">if (typeof iyziUcsInit == \'undefined\') {var iyziUcsInit = {"baseUrl":"https://sandbox-api.iyzipay.com", "buyerProtectedConsumer":false,"ucsToken":"7e5564c0-7b4a-4b8e-9566-dd79e52ece14","scriptType":"CONSUMER_WITH_CARD_EXIST","buyerProtectedMerchant":false,"maskedGsmNumber":"+90********12","ucsConsentRequiredConsumer":false,"gsmNumber":"+905545545512","merchantName":"Sandbox Merchant Name - 3408275", createTag: function () {var iyziUcsJSTag = document.createElement(\'script\'); iyziUcsJSTag.setAttribute(\'src\', \'https://sandbox-static.iyzipay.com/checkoutform/v2/bundle.js?v=1755157716241\'); document.head.appendChild(iyziUcsJSTag);}};if (typeof iyziInit == \'undefined\') { iyziUcsInit.createTag(); }}</script><script type="text/javascript">if (typeof iyziSubscriptionInit == \'undefined\') {var iyziSubscriptionInit = {"daysOfTrialPeriod":"0","intervalCount":"1","subscriptionState":"START_WITH_PAY","interval":"MONTHLY","recurrenceCount":"12","pricingPlanPrice":"19.99"}}</script>';
  tempDiv.innerHTML = scriptContent;
  const scripts = Array.from(tempDiv.querySelectorAll('script'));
  scripts.forEach((script) => {
    const newScript = document.createElement('script');
    newScript.textContent = script.textContent;
    document.head.appendChild(newScript);
  });
  // const script = document.createElement('script');
  // script.type = 'text/javascript';
  // script.textContent = "console.log('Hello world. This is awesome mehn.')";
  // document.head.appendChild(script);

  // const containerRef = useRef(null);
  // useLayoutEffect(() => {
  //   if (!containerRef.current) return;

  //   // Create a DocumentFragment that parses scripts
  //   const range = document.createRange();
  //   const fragment = range.createContextualFragment(scriptContent);

  //   // Clear any existing content and append the fragment
  //   containerRef.current.innerHTML = '';
  //   containerRef.current.append(fragment);
  // }, [scriptContent]);

  return (
    <>
      <h1>Hello world</h1>
      {/* <div ref={containerRef}></div> */}
      <iframe
        srcDoc={scriptContent}
        frameBorder="0"
        style={{ width: '100%', height: '800px', border: 'none' }}
      ></iframe>
    </>
  );
}

export default App;
