`use strict`;
    function getElementWidth(content, padding, border) {
        const contentWidth = parseFloat (content);
        const paddingWidth = parseFloat (padding) * 2;
        const borderWidth = parseFloat (border) * 2;

    return contentWidth + paddingWidth + borderWidth;
    }

    console.log(getElementWidth("50px", "8px", "4px"));
    console.log(getElementWidth("60px", "12px", "8.5px")); 
    console.log(getElementWidth("200px", "0px", "0px")); 

    // Live reload enabled.
// task-1.js:9 You ordered 5 droids worth 15000 credits!
// task-1.js:10 You ordered 3 droids worth 3000 credits!
// task-1.js:11 You ordered 10 droids worth 5000 credits!
// task-2.js:38 Shipping to Australia will cost 170 credits
// task-2.js:39 Shipping to Germany will cost 100 credits
// task-2.js:40 Shipping to Sweden will cost 120 credits
// task-3.js:34 74
// task-3.js:35 101
// task-3.js:36 200