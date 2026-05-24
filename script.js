// ক্যালকুলেটর এলিমেন্ট নির্বাচন
var elt = document.getElementById('calculator');

// ক্যালকুলেটর কনফিগারেশন
var calculator = Desmos.GraphingCalculator(elt, {
    expressions: true,     // সমীকরণ লেখার বক্স
    settingsMenu: true,    // সেটিংস মেনু
    zoomButtons: true,     // জুম করার বাটন
    keypad: true,          // ডিজিটাল কিপ্যাড
    expressionsCollapsed: false
});

// ডিফল্ট হিসেবে একটি গ্রাফ সেট করা
calculator.setExpression({id: 'graph1', latex: 'y=x^2'});