(function(){
'use strict';
/* ---------- i18n ---------- */
var D={
ar:{app:'دفتر',dash:'لوحة الأرقام',sales:'فواتير البيع',purch:'فواتير الشراء',cust:'العملاء',supp:'الموردون',items:'المخزن والأصناف',exp:'المصروفات',jour:'قيود اليومية',tb:'ميزان المراجعة',is:'قائمة الدخل',bs:'الميزانية',more:'التقارير',main:'الرئيسية',data:'البيانات',
credit:'تم عمل الموقع بواسطة',author:'مينا عادل',
k_sales:'إجمالي المبيعات',k_profit:'صافي الربح',k_cash:'النقدية',k_ar:'مستحق من العملاء',k_ap:'مستحق للموردين',k_inv:'قيمة المخزون',
c_month:'المبيعات والمشتريات شهريا',c_exp:'توزيع المصروفات',recent:'آخر الفواتير',lowstock:'أصناف قاربت على النفاد',allok:'كل الأصناف كفاية',
new_sale:'فاتورة بيع جديدة',new_purch:'فاتورة شراء جديدة',new_cust:'عميل جديد',new_supp:'مورد جديد',new_item:'صنف جديد',new_exp:'مصروف جديد',new_je:'قيد يدوي',
no:'رقم',date:'التاريخ',party:'الطرف',total:'الإجمالي',paid:'المدفوع',due:'المتبقي',status:'الحالة',name:'الاسم',phone:'التليفون',balance:'الرصيد',
sku:'الكود',unit:'الوحدة',qty:'الكمية',price:'السعر',cost:'متوسط التكلفة',sellp:'سعر البيع',value:'القيمة',item:'الصنف',desc:'البيان',amount:'المبلغ',acc:'الحساب',pay_from:'مدفوع من',
debit:'مدين',credit_:'دائن',paid_s:'مدفوعة',part_s:'مدفوعة جزئيا',unpaid_s:'غير مدفوعة',
sub:'الإجمالي قبل الضريبة',vat:'ضريبة القيمة المضافة',vatrate:'نسبة الضريبة',none:'بدون ضريبة',grand:'الإجمالي النهائي',paidnow:'المبلغ المدفوع الآن',
save:'حفظ',cancel:'إلغاء',close:'إغلاق',print:'طباعة / PDF',xl:'Excel',add_line:'+ سطر',search:'بحث...',pay:'تسجيل دفعة',view:'عرض',
sel_cust:'اختر العميل',sel_supp:'اختر المورد',sel_item:'اختر الصنف',cash_cust:'عميل نقدي',
e_party:'اختار الطرف',e_lines:'أضف صنف واحد على الأقل',e_stock:'الكمية المتاحة أقل من المطلوب للصنف',e_amt:'اكتب مبلغ صحيح',e_name:'اكتب الاسم',e_je:'مدين ودائن لازم يكونوا مختلفين',
saved:'تم الحفظ',tb_ok:'الميزان متوازن',tb_bad:'الميزان غير متوازن',net_profit:'صافي الربح',net_loss:'صافي الخسارة',
rev:'الإيرادات',cogs:'تكلفة البضاعة المباعة',gp:'مجمل الربح',opex:'المصروفات التشغيلية',assets:'الأصول',liab:'الخصوم',equity:'حقوق الملكية',cur_p:'أرباح الفترة',tot_a:'إجمالي الأصول',tot_le:'إجمالي الخصوم وحقوق الملكية',
sale_inv:'فاتورة بيع',purch_inv:'فاتورة شراء',reset:'إعادة بيانات التجربة',reset_q:'هتمسح كل بياناتك وترجع بيانات التجربة. متأكد؟',demo:'بيانات تجريبية',
cur:'ج.م',lang:'English',edit:'تعديل',void:'إلغاء الفاتورة',void_s:'ملغاة',void_q:'هتتلغي الفاتورة وتتعمل قيود عكسية، والمخزن والأرصدة هترجع زي ما كانت. متأكد؟',e_void_stock:'مينفعش: الكمية اتباعت من الصنف',reverse:'عكس',del:'حذف',del_q:'هيتعمل قيد عكسي للقيد ده. متأكد؟',replaces:'بدل',voided:'تم الإلغاء',rev_s:'معكوس',avail:'المتاح',left:'المتبقي',linetot:'إجمالي السطر',e_over:'المبلغ المدفوع أكبر من إجمالي الفاتورة',e_stock2:'الكمية أكبر من المتاح في المخزن',e_row:'في سطر ناقص: اختار الصنف واكتب الكمية والسعر',
A1000:'النقدية والخزينة',A1100:'العملاء',A1200:'المخزون',A1300:'ضريبة مدخلات',A2000:'الموردون',A2100:'ضريبة مخرجات',A3000:'رأس المال',A4000:'إيرادات المبيعات',A5000:'تكلفة البضاعة المباعة',A6000:'إيجار',A6100:'مرتبات وأجور',A6200:'كهرباء ومياه وإنترنت',A6300:'مصروفات أخرى',
opening:'رصيد افتتاحي - رأس المال',je_sale:'فاتورة بيع',je_purch:'فاتورة شراء',je_pay:'دفعة على فاتورة',inv_no:'فاتورة رقم',from:'من',to:'إلى',kg:'كجم',pc:'قطعة',lt:'لتر',bx:'علبة'},
en:{app:'Daftar',dash:'Dashboard',sales:'Sales invoices',purch:'Purchase invoices',cust:'Customers',supp:'Suppliers',items:'Inventory',exp:'Expenses',jour:'Journal',tb:'Trial balance',is:'Income statement',bs:'Balance sheet',more:'Reports',main:'MAIN',data:'DATA',
credit:'Website made by',author:'Mina Adel',
k_sales:'Total sales',k_profit:'Net profit',k_cash:'Cash',k_ar:'Receivables',k_ap:'Payables',k_inv:'Inventory value',
c_month:'Sales and purchases by month',c_exp:'Expense split',recent:'Latest invoices',lowstock:'Low stock items',allok:'All items well stocked',
new_sale:'New sales invoice',new_purch:'New purchase invoice',new_cust:'New customer',new_supp:'New supplier',new_item:'New item',new_exp:'New expense',new_je:'Manual entry',
no:'No.',date:'Date',party:'Party',total:'Total',paid:'Paid',due:'Due',status:'Status',name:'Name',phone:'Phone',balance:'Balance',
sku:'Code',unit:'Unit',qty:'Qty',price:'Price',cost:'Avg cost',sellp:'Sell price',value:'Value',item:'Item',desc:'Description',amount:'Amount',acc:'Account',pay_from:'Paid from',
debit:'Debit',credit_:'Credit',paid_s:'Paid',part_s:'Partly paid',unpaid_s:'Unpaid',
sub:'Subtotal',vat:'VAT',vatrate:'VAT rate',none:'No VAT',grand:'Grand total',paidnow:'Amount paid now',
save:'Save',cancel:'Cancel',close:'Close',print:'Print / PDF',xl:'Excel',add_line:'+ Line',search:'Search...',pay:'Record payment',view:'View',
sel_cust:'Select customer',sel_supp:'Select supplier',sel_item:'Select item',cash_cust:'Cash customer',
e_party:'Pick the party',e_lines:'Add at least one item',e_stock:'Not enough stock for item',e_amt:'Enter a valid amount',e_name:'Enter a name',e_je:'Debit and credit accounts must differ',
saved:'Saved',tb_ok:'Trial balance is balanced',tb_bad:'Trial balance is out of balance',net_profit:'Net profit',net_loss:'Net loss',
rev:'Revenue',cogs:'Cost of goods sold',gp:'Gross profit',opex:'Operating expenses',assets:'Assets',liab:'Liabilities',equity:'Equity',cur_p:'Current period profit',tot_a:'Total assets',tot_le:'Total liabilities and equity',
sale_inv:'Sales invoice',purch_inv:'Purchase invoice',reset:'Reset demo data',reset_q:'This erases your data and restores the demo data. Sure?',demo:'Demo data',
cur:'EGP',lang:'العربية',edit:'Edit',void:'Cancel invoice',void_s:'Cancelled',void_q:'The invoice will be cancelled with reversing entries; stock and balances go back as they were. Sure?',e_void_stock:'Not possible: this item was already sold',reverse:'Reversal',del:'Delete',del_q:'A reversing entry will be posted for this entry. Sure?',replaces:'replaces',voided:'Cancelled',rev_s:'Reversed',avail:'Available',left:'Left',linetot:'Line total',e_over:'Paid amount is more than the invoice total',e_stock2:'Quantity is more than the stock on hand',e_row:'A line is incomplete: pick the item and enter qty and price',
A1000:'Cash',A1100:'Accounts receivable',A1200:'Inventory',A1300:'Input VAT',A2000:'Accounts payable',A2100:'Output VAT',A3000:'Capital',A4000:'Sales revenue',A5000:'Cost of goods sold',A6000:'Rent',A6100:'Salaries',A6200:'Utilities and internet',A6300:'Other expenses',
opening:'Opening balance - capital',je_sale:'Sales invoice',je_purch:'Purchase invoice',je_pay:'Payment on invoice',inv_no:'Invoice no.',from:'From',to:'To',kg:'kg',pc:'pc',lt:'L',bx:'box'}};
var ACC=[['1000','a'],['1100','a'],['1200','a'],['1300','a'],['2000','l'],['2100','l'],['3000','e'],['4000','r'],['5000','x'],['6000','x'],['6100','x'],['6200','x'],['6300','x']];
var EXPACC=['6000','6100','6200','6300'];
var S,lang,view='dash',KEY='daftar_v1';
function t(k){return (D[lang]||D.ar)[k]||k}
function an(a){return a+' '+t('A'+a)}
function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(n,d){n=+n||0;return n.toLocaleString('en-US',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d})}
function r2(n){return Math.round((+n+Number.EPSILON)*100)/100}
function uid(){S.seq=(S.seq||0)+1;return S.seq}
function today(){return new Date().toISOString().slice(0,10)}
function toast(m){var e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('show')},2200)}
/* ---------- data ---------- */
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function blank(){return {seq:0,lang:'ar',customers:[],suppliers:[],items:[],invoices:[],journal:[]}}
function post(date,desc,ref,lines){
  lines=lines.filter(function(l){return l[1]||l[2]}).map(function(l){return {acc:l[0],dr:r2(l[1]||0),cr:r2(l[2]||0)}});
  S.journal.push({id:uid(),date:date,desc:desc,ref:ref||'',lines:lines});
}
function sumInv(lines,rate){var sub=0;lines.forEach(function(l){sub+=r2(l.qty*l.price)});sub=r2(sub);var vat=r2(sub*rate/100);return {sub:sub,vat:vat,total:r2(sub+vat)}}
function addInvoice(type,date,partyId,lines,rate,paid){
  var inv={id:uid(),type:type,no:0,date:date,partyId:partyId,lines:lines,rate:rate,paid:0,cogs:0};
  var tt=sumInv(lines,rate);inv.sub=tt.sub;inv.vat=tt.vat;inv.total=tt.total;
  paid=Math.min(r2(paid||0),inv.total);inv.paid=paid;
  var cnt=S.invoices.filter(function(x){return x.type===type}).length;inv.no=(type==='sale'?'S-':'P-')+String(1001+cnt);
  if(type==='sale'){
    var cg=0;lines.forEach(function(l){var it=itemById(l.itemId);var c=it.qty>0?(l.qty>=it.qty?it.val:r2(l.qty*it.val/it.qty)):0;cg+=c;it.val=r2(it.val-c);it.qty=r2(it.qty-l.qty);it.cost=it.qty>0?r2(it.val/it.qty):it.cost;l.c=c;l.cost=l.qty?r2(c/l.qty):0});
    inv.cogs=r2(cg);
    post(date,t('je_sale')+' '+inv.no,inv.id,[['1000',paid,0],['1100',r2(inv.total-paid),0],['4000',0,inv.sub],['2100',0,inv.vat],['5000',inv.cogs,0],['1200',0,inv.cogs]]);
  }else{
    lines.forEach(function(l){var it=itemById(l.itemId);it.val=r2(it.val+r2(l.qty*l.price));it.qty=r2(it.qty+l.qty);it.cost=it.qty>0?r2(it.val/it.qty):l.price});
    post(date,t('je_purch')+' '+inv.no,inv.id,[['1200',inv.sub,0],['1300',inv.vat,0],['1000',0,paid],['2000',0,r2(inv.total-paid)]]);
  }
  S.invoices.push(inv);return inv;
}
function payInvoice(inv,amt,date){
  amt=Math.min(r2(amt),r2(inv.total-inv.paid));if(amt<=0)return;inv.paid=r2(inv.paid+amt);
  if(inv.type==='sale')post(date,t('je_pay')+' '+inv.no,inv.id,[['1000',amt,0],['1100',0,amt]]);
  else post(date,t('je_pay')+' '+inv.no,inv.id,[['2000',amt,0],['1000',0,amt]]);
}
function reverseJe(j,date){post(date,t('reverse')+': '+j.desc,'rev',j.lines.map(function(l){return [l.acc,l.cr,l.dr]}));j.rev=true}
function voidInvoice(inv){
  if(inv.void)return 'x';
  var k;
  if(inv.type==='purchase'){for(k=0;k<inv.lines.length;k++){var it0=itemById(inv.lines[k].itemId);if(it0.qty<inv.lines[k].qty-1e-9)return t('e_void_stock')+': '+it0.name}}
  S.journal.filter(function(j){return j.ref===inv.id&&!j.rev}).forEach(function(j){reverseJe(j,today())});
  inv.lines.forEach(function(l){var it=itemById(l.itemId);
    if(inv.type==='sale'){var c=l.c!=null?l.c:r2(l.qty*(l.cost||0));it.qty=r2(it.qty+l.qty);it.val=r2(it.val+c)}
    else{it.qty=r2(it.qty-l.qty);it.val=r2(it.val-r2(l.qty*l.price))}
    it.cost=it.qty>0?r2(it.val/it.qty):it.cost});
  inv.void=true;return null;
}
function itemById(id){return S.items.filter(function(i){return i.id==id})[0]}
function partyById(type,id){return (type==='sale'?S.customers:S.suppliers).filter(function(p){return p.id==id})[0]}
function seed(){
  S=blank();S.lang=lang||'ar';
  var C=[['شركة النور للتجارة','01012345601'],['سوبر ماركت الأمل','01122334402'],['مطعم السلطان','01233445503'],['محمد إبراهيم (نقدي)','01099887704']];
  var Su=[['الشرق للمواد الغذائية','0225551111'],['مصنع الدلتا للزيوت','0453332222'],['شركة السكر المتحدة','0482223333']];
  C.forEach(function(c){S.customers.push({id:uid(),name:c[0],phone:c[1]})});
  Su.forEach(function(c){S.suppliers.push({id:uid(),name:c[0],phone:c[1]})});
  var I=[['أرز مصري','RC-01','kg',22,32],['زيت عباد الشمس','OL-02','lt',58,78],['سكر','SG-03','kg',24,31],['شاي','TE-04','bx',45,62],['مكرونة','PS-05','pc',9,13],['صلصة طماطم','TS-06','bx',12,18]];
  I.forEach(function(i){S.items.push({id:uid(),name:i[0],sku:i[1],unit:i[2],cost:0,val:0,qty:0,price:i[4],_c:i[3]})});
  post('2026-06-01',t('opening'),'',[['1000',1500000,0],['3000',0,1500000]]);
  var it=S.items,cu=S.customers,su=S.suppliers;
  function P(d,s,arr,paid){var m=d<'2026-07'?7:14;addInvoice('purchase',d,su[s].id,arr.map(function(a){return {itemId:it[a[0]].id,qty:a[1]*m,price:it[a[0]]._c*a[2]}}),14,paid*m)}
  function V(d,c,arr,paid,rate){var ls=arr.map(function(a){return {itemId:it[a[0]].id,qty:a[1]*10,price:it[a[0]].price}});var tt=sumInv(ls,rate==null?14:rate);addInvoice('sale',d,cu[c].id,ls,rate==null?14:rate,paid==='all'?tt.total:paid*10)}
  P('2026-06-03',0,[[0,1200,1],[4,900,1],[5,500,1]],30000);
  P('2026-06-05',1,[[1,300,1],[3,200,1]],0);
  P('2026-06-07',2,[[2,900,1]],20000);
  V('2026-06-12',0,[[0,150,1],[1,40,1]],'all');
  V('2026-06-20',1,[[2,120,1],[4,200,1]],5000);
  V('2026-07-04',2,[[0,200,1],[3,60,1]],'all');
  P('2026-07-10',0,[[0,600,1.02],[5,300,1]],20000);
  V('2026-07-18',3,[[4,150,1],[5,80,1]],'all',0);
  V('2026-08-02',0,[[1,70,1],[2,150,1]],20000);
  V('2026-08-15',1,[[0,180,1],[3,40,1]],'all');
  P('2026-08-22',1,[[1,150,1.03]],0);
  P('2026-09-01',0,[[3,100,1.02]],40000);
  V('2026-09-05',2,[[0,250,1],[1,60,1],[4,100,1]],'all');
  V('2026-09-19',0,[[3,70,1],[5,120,1]],10000);
  P('2026-10-02',2,[[2,500,1.04],[0,400,1.03]],25000);
  V('2026-10-11',1,[[0,220,1],[2,200,1]],'all');
  V('2026-10-25',3,[[1,50,1],[3,30,1]],'all',0);
  V('2026-11-06',0,[[0,300,1],[4,150,1],[5,90,1]],40000);
  V('2026-11-14',2,[[1,80,1],[2,180,1]],'all');
  V('2026-11-22',1,[[0,150,1],[3,50,1]],0);
  [['2026-06-30','6000',12000,'إيجار المحل - يونيو'],['2026-07-30','6000',12000,'إيجار المحل - يوليو'],['2026-08-30','6000',12000,'إيجار المحل - أغسطس'],['2026-09-30','6000',12000,'إيجار المحل - سبتمبر'],['2026-10-30','6000',12000,'إيجار المحل - أكتوبر'],['2026-06-30','6100',18000,'مرتبات يونيو'],['2026-07-30','6100',18000,'مرتبات يوليو'],['2026-08-30','6100',18500,'مرتبات أغسطس'],['2026-09-30','6100',18500,'مرتبات سبتمبر'],['2026-10-30','6100',19000,'مرتبات أكتوبر'],['2026-08-10','6200',2300,'كهرباء وإنترنت'],['2026-10-10','6200',2650,'كهرباء وإنترنت'],['2026-09-14','6300',1800,'صيانة وتغليف'],['2026-11-12','6300',2400,'دعاية وإعلان']].forEach(function(e){post(e[0],e[3],'exp',[[e[1],e[2],0],['1000',0,e[2]]])});
  S.items.forEach(function(i){delete i._c});
  S.journal.sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:a.id-b.id});
  save();
}
function load(){try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}if(!S||!S.journal)seed();else S.items.forEach(function(i){if(i.val==null)i.val=r2(i.qty*i.cost)})}
/* ---------- calculations ---------- */
function bal(){var b={};ACC.forEach(function(a){b[a[0]]={dr:0,cr:0}});S.journal.forEach(function(j){j.lines.forEach(function(l){b[l.acc].dr+=l.dr;b[l.acc].cr+=l.cr})});return b}
function net(b,a){return r2(b[a].dr-b[a].cr)}
function figures(){
  var b=bal(),rev=-net(b,'4000'),cogs=net(b,'5000'),ex=0;EXPACC.forEach(function(a){ex+=net(b,a)});
  return {b:b,rev:rev,cogs:cogs,gp:r2(rev-cogs),ex:r2(ex),np:r2(rev-cogs-ex),cash:net(b,'1000'),ar:net(b,'1100'),ap:-net(b,'2000'),inv:net(b,'1200')};
}
function invStatus(i){if(i.void)return ['p-mid',t('void_s')];return i.paid>=i.total-.001?['p-ok',t('paid_s')]:i.paid>0?['p-mid',t('part_s')]:['p-bad',t('unpaid_s')]}
function partyBal(type,id){var s=0;S.invoices.forEach(function(i){if(!i.void&&i.type===type&&i.partyId==id)s+=i.total-i.paid});return r2(s)}
/* ---------- icons ---------- */
var IC={dash:'<path d="M3 13h8V3H3zM13 21h8v-6h-8zM13 3v6h8V3zM3 21h8v-6H3z"/>',sales:'<path d="M4 4h16v16l-3-2-3 2-2-2-2 2-3-2-3 2zM8 9h8M8 13h5"/>',purch:'<path d="M6 6h15l-2 9H8zM6 6L5 3H2M9 20a1 1 0 100-2 1 1 0 000 2zM18 20a1 1 0 100-2 1 1 0 000 2z"/>',cust:'<path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM22 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8"/>',supp:'<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',items:'<path d="M21 8l-9-5-9 5v8l9 5 9-5zM3.3 8L12 13l8.7-5M12 22V13"/>',exp:'<path d="M12 2v20M17 6H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>',jour:'<path d="M4 4h12a4 4 0 014 4v12H8a4 4 0 01-4-4zM8 9h8M8 13h8"/>',tb:'<path d="M12 3v18M5 7h14M5 7l-3 8a3 3 0 006 0zM19 7l-3 8a3 3 0 006 0zM8 21h8"/>',is:'<path d="M3 3v18h18M7 14l4-4 3 3 5-6"/>',bs:'<path d="M4 20h16M6 20V10M12 20V4M18 20v-7"/>'};
function ico(k){return '<svg viewBox="0 0 24 24">'+IC[k]+'</svg>'}
/* ---------- layout ---------- */
var NAV=[['sep','main'],['dash'],['sales'],['purch'],['sep','data'],['cust'],['supp'],['items'],['exp'],['jour'],['sep','more'],['tb'],['is'],['bs']];
function renderSide(){
  var h='<div class="logo"><span class="grad">'+(lang==='ar'?'دفتر':'Daftar')+'</span><b>.</b></div>';
  NAV.forEach(function(n){if(n[0]==='sep')h+='<div class="sep">'+t(n[1])+'</div>';else h+='<button class="nv'+(view===n[0]?' on':'')+'" data-v="'+n[0]+'">'+ico(n[0])+'<span>'+t(n[0])+'</span></button>'});
  $('#side').innerHTML=h;
}
function setLang(l){lang=l;S.lang=l;save();document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';render()}
function render(){
  renderSide();$('#ttl').textContent=t(view);$('#langBtn').textContent=t('lang');document.title=(lang==='ar'?'دفتر':'Daftar')+' | '+t(view);
  $('#credit').innerHTML=t('credit')+' <b>'+t('author')+'</b>';
  var v=$('#view');v.style.animation='none';void v.offsetWidth;v.style.animation='';
  V_[view]();
  document.querySelectorAll('[data-count]').forEach(countUp);
}
function countUp(el){var to=+el.dataset.count,t0=performance.now(),d=900;(function f(n){var p=Math.min(1,(n-t0)/d),e=1-Math.pow(1-p,3);el.textContent=fmt(to*e);if(p<1)requestAnimationFrame(f)})(t0)}
function money(n){return '<span class="n">'+fmt(n)+'</span>'}
function table(head,rows,foot,cls){
  return '<div class="tw"><table><thead><tr>'+head.map(function(h){return '<th'+(h[1]?' class="n"':'')+'>'+h[0]+'</th>'}).join('')+'</tr></thead><tbody>'+(rows.length?rows.join(''):'<tr><td colspan="'+head.length+'" class="empty">—</td></tr>')+'</tbody>'+(foot?'<tfoot>'+foot+'</tfoot>':'')+'</table></div>';
}
/* ---------- views ---------- */
var V_={};
V_.dash=function(){
  var f=figures(),months=[],now=new Date();
  for(var i=5;i>=0;i--){var d=new Date(now.getFullYear(),now.getMonth()-i,1);months.push(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'))}
  var sm={},pm={};S.invoices.forEach(function(x){if(x.void)return;var m=x.date.slice(0,7);(x.type==='sale'?sm:pm)[m]=((x.type==='sale'?sm:pm)[m]||0)+x.sub});
  var mx=1;months.forEach(function(m){mx=Math.max(mx,sm[m]||0,pm[m]||0)});
  var W=520,H=210,bw=26,svg='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="direction:ltr"><defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc861"/><stop offset="1" stop-color="#ff5fa2"/></linearGradient><linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9d8fff"/><stop offset="1" stop-color="#5b4bd6"/></linearGradient></defs>';
  months.forEach(function(m,i){var x=18+i*(W-30)/6,s=(sm[m]||0)/mx*150,p=(pm[m]||0)/mx*150;
    svg+='<rect class="bar-a" x="'+x+'" y="'+(170-s)+'" width="'+bw+'" height="'+s+'" rx="6" fill="url(#gs)" style="transform-origin:'+x+'px 170px;animation:grow .9s '+(i*.08)+'s both cubic-bezier(.2,.9,.2,1)"/><rect x="'+(x+bw+4)+'" y="'+(170-p)+'" width="'+bw+'" height="'+p+'" rx="6" fill="url(#gp)" style="transform-origin:'+x+'px 170px;animation:grow .9s '+(i*.08+.05)+'s both cubic-bezier(.2,.9,.2,1)"/><text class="bar-x" x="'+(x+bw+2)+'" y="192" text-anchor="middle">'+m.slice(5)+'/'+m.slice(2,4)+'</text>'});
  svg+='</svg><div class="donut-l"><span><i style="background:#ffc861"></i>'+t('sales')+'</span><span><i style="background:#7b6bff"></i>'+t('purch')+'</span></div>';
  var b=f.b,cols=['#ffc861','#ff5fa2','#7b6bff','#4ade80'],tot=0,parts=EXPACC.map(function(a){var v=net(b,a);tot+=v;return v}),ang=0,dn='<svg viewBox="0 0 120 120" width="150" style="display:block;margin:0 auto"><circle cx="60" cy="60" r="42" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="18"/>';
  var C=2*Math.PI*42,off=0;parts.forEach(function(v,i){var l=tot?v/tot*C:0;dn+='<circle cx="60" cy="60" r="42" fill="none" stroke="'+cols[i]+'" stroke-width="18" stroke-dasharray="'+l+' '+(C-l)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 60 60)" style="animation:dash 1.2s both"/>';off+=l});
  dn+='<text x="60" y="64" text-anchor="middle" fill="#f4f0ff" font-size="13" font-weight="900" font-family="Cairo">'+fmt(tot,0)+'</text></svg><div class="donut-l">'+EXPACC.map(function(a,i){return '<span><i style="background:'+cols[i]+'"></i>'+t('A'+a)+'</span>'}).join('')+'</div>';
  var low=S.items.filter(function(i){return i.qty<400}).sort(function(a,b){return a.qty-b.qty}).slice(0,5);
  var rec=S.invoices.filter(function(i){return !i.void}).slice().sort(function(a,b){return a.date<b.date?1:-1}).slice(0,6);
  var K=[['k_sales',f.rev,'#ffc861'],['k_profit',f.np,'#4ade80'],['k_cash',f.cash,'#7b6bff'],['k_ar',f.ar,'#ff5fa2'],['k_ap',f.ap,'#ffb347'],['k_inv',f.inv,'#6bd6ff']];
  $('#view').innerHTML='<div class="grid kpis">'+K.map(function(k){return '<div class="card kpi"><i style="background:'+k[2]+'"></i><small>'+t(k[0])+'</small><div class="v" data-count="'+k[1]+'">0</div><small>'+t('cur')+'</small></div>'}).join('')+'</div>'+
  '<div class="grid cols"><div class="card"><h3>'+t('c_month')+'</h3>'+svg+'</div><div class="card"><h3>'+t('c_exp')+'</h3>'+dn+'</div></div>'+
  '<div class="grid cols" style="margin-top:14px"><div class="card"><h3>'+t('recent')+'</h3>'+table([[t('no')],[t('date')],[t('party')],[t('total'),1],[t('status')]],rec.map(function(i){var p=partyById(i.type,i.partyId),s=invStatus(i);return '<tr><td>'+i.no+'</td><td>'+i.date+'</td><td>'+esc(p?p.name:t('cash_cust'))+'</td><td class="n">'+fmt(i.total)+'</td><td><span class="pill '+s[0]+'">'+s[1]+'</span></td></tr>'}))+'</div>'+
  '<div class="card"><h3>'+t('lowstock')+'</h3>'+(low.length?low.map(function(i){return '<div class="low"><span>'+esc(i.name)+'</span><b class="n neg">'+fmt(i.qty,0)+' '+t(i.unit)+'</b></div>'}).join(''):'<div class="empty">'+t('allok')+'</div>')+'</div></div>';
};
function toolbar(btns,filter){return '<div class="bar">'+(filter?'<input class="in search" id="flt" placeholder="'+t('search')+'">':'')+'<span class="sp"></span>'+btns+'</div>'}
function invList(type){
  var list=S.invoices.filter(function(i){return i.type===type}).sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:b.id-a.id});
  var rows=list.map(function(i){var p=partyById(type,i.partyId),s=invStatus(i);return '<tr data-s="'+esc((i.no+' '+(p?p.name:'')).toLowerCase())+'"><td><b>'+i.no+'</b></td><td>'+i.date+'</td><td>'+esc(p?p.name:t('cash_cust'))+'</td><td class="n">'+fmt(i.total)+'</td><td class="n">'+fmt(i.paid)+'</td><td class="n">'+fmt(i.total-i.paid)+'</td><td><span class="pill '+s[0]+'">'+s[1]+'</span></td><td><button class="btn ghost sm" data-a="view" data-id="'+i.id+'">'+t('view')+'</button></td></tr>'}),
  tot=list.reduce(function(a,i){return a+(i.void?0:i.total)},0);
  $('#view').innerHTML=toolbar('<button class="btn ghost" data-a="xl" data-r="'+type+'">'+t('xl')+'</button><button class="btn ghost" data-a="print">'+t('print')+'</button><button class="btn" data-a="newinv" data-t="'+type+'">+ '+t(type==='sale'?'new_sale':'new_purch')+'</button>',1)+'<div class="card" id="rep"><h3>'+t(type==='sale'?'sales':'purch')+'<span class="n">'+fmt(tot)+' '+t('cur')+'</span></h3>'+table([[t('no')],[t('date')],[t('party')],[t('total'),1],[t('paid'),1],[t('due'),1],[t('status')],['']],rows)+'</div>';
}
V_.sales=function(){invList('sale')};V_.purch=function(){invList('purchase')};
function partyList(type){
  var arr=type==='sale'?S.customers:S.suppliers;
  var rows=arr.map(function(p){var b=partyBal(type,p.id),cnt=S.invoices.filter(function(i){return !i.void&&i.type===type&&i.partyId==p.id}).length;return '<tr data-s="'+esc((p.name+' '+p.phone).toLowerCase())+'"><td><b>'+esc(p.name)+'</b></td><td class="n">'+esc(p.phone)+'</td><td class="n">'+cnt+'</td><td class="n '+(b>0?'neg':'')+'">'+fmt(b)+'</td></tr>'});
  $('#view').innerHTML=toolbar('<button class="btn ghost" data-a="xl" data-r="'+(type==='sale'?'cust':'supp')+'">'+t('xl')+'</button><button class="btn ghost" data-a="print">'+t('print')+'</button><button class="btn" data-a="newparty" data-t="'+type+'">+ '+t(type==='sale'?'new_cust':'new_supp')+'</button>',1)+'<div class="card" id="rep"><h3>'+t(type==='sale'?'cust':'supp')+'</h3>'+table([[t('name')],[t('phone'),1],[t('no'),1],[t('balance'),1]],rows)+'</div>';
}
V_.cust=function(){partyList('sale')};V_.supp=function(){partyList('purchase')};
V_.items=function(){
  var tv=0,rows=S.items.map(function(i){var v=i.val;tv+=v;return '<tr data-s="'+esc((i.name+' '+i.sku).toLowerCase())+'"><td><b>'+esc(i.name)+'</b></td><td class="n">'+esc(i.sku)+'</td><td>'+t(i.unit)+'</td><td class="n '+(i.qty<400?'neg':'')+'">'+fmt(i.qty,0)+'</td><td class="n">'+fmt(i.cost)+'</td><td class="n">'+fmt(i.price)+'</td><td class="n">'+fmt(v)+'</td></tr>'});
  $('#view').innerHTML=toolbar('<button class="btn ghost" data-a="xl" data-r="items">'+t('xl')+'</button><button class="btn ghost" data-a="print">'+t('print')+'</button><button class="btn" data-a="newitem">+ '+t('new_item')+'</button>',1)+'<div class="card" id="rep"><h3>'+t('items')+'</h3>'+table([[t('item')],[t('sku'),1],[t('unit')],[t('qty'),1],[t('cost'),1],[t('sellp'),1],[t('value'),1]],rows,'<tr><td colspan="6">'+t('total')+'</td><td class="n">'+fmt(tv)+'</td></tr>')+'</div>';
};
V_.exp=function(){
  var list=[];S.journal.forEach(function(j){if(j.ref==='exp'&&!j.rev){var l=j.lines.filter(function(x){return x.dr})[0];list.push({d:j.date,a:l.acc,m:l.dr,t:j.desc,id:j.id})}});
  list.sort(function(a,b){return a.d<b.d?1:-1});var tot=0;
  var rows=list.map(function(e){tot+=e.m;return '<tr data-s="'+esc(e.t.toLowerCase())+'"><td>'+e.d+'</td><td>'+esc(e.t)+'</td><td>'+t('A'+e.a)+'</td><td class="n">'+fmt(e.m)+'</td><td><button class="btn ghost sm" data-a="delje" data-id="'+e.id+'">'+t('del')+'</button></td></tr>'});
  $('#view').innerHTML=toolbar('<button class="btn ghost" data-a="xl" data-r="exp">'+t('xl')+'</button><button class="btn ghost" data-a="print">'+t('print')+'</button><button class="btn" data-a="newexp">+ '+t('new_exp')+'</button>',1)+'<div class="card" id="rep"><h3>'+t('exp')+'</h3>'+table([[t('date')],[t('desc')],[t('acc')],[t('amount'),1],['']],rows,'<tr><td colspan="3">'+t('total')+'</td><td class="n">'+fmt(tot)+'</td><td></td></tr>')+'</div>';
};
V_.jour=function(){
  var rows=[],td=0,tc=0;
  S.journal.slice().sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:b.id-a.id}).forEach(function(j){
    j.lines.forEach(function(l,k){td+=l.dr;tc+=l.cr;rows.push('<tr style="'+(j.rev?'opacity:.5':'')+'" data-s="'+esc((j.desc+' '+j.date).toLowerCase())+'">'+(k?'<td></td><td></td>':'<td class="n">'+j.date+'</td><td><b>'+esc(j.desc)+'</b></td>')+'<td style="padding-inline-start:'+(l.cr?'32':'12')+'px">'+an(l.acc)+'</td><td class="n">'+(l.dr?fmt(l.dr):'')+'</td><td class="n">'+(l.cr?fmt(l.cr):'')+'</td><td>'+(k?'':(j.rev?'<span class="pill p-mid">'+t('rev_s')+'</span>':((j.ref==='exp'||j.ref==='man')?'<button class="btn ghost sm" data-a="delje" data-id="'+j.id+'">'+t('del')+'</button>':'')))+'</td></tr>')})});
  $('#view').innerHTML=toolbar('<button class="btn ghost" data-a="xl" data-r="jour">'+t('xl')+'</button><button class="btn ghost" data-a="print">'+t('print')+'</button><button class="btn" data-a="newje">+ '+t('new_je')+'</button>',1)+'<div class="card" id="rep"><h3>'+t('jour')+'</h3>'+table([[t('date'),1],[t('desc')],[t('acc')],[t('debit'),1],[t('credit_'),1],['']],rows,'<tr><td colspan="3">'+t('total')+'</td><td class="n">'+fmt(td)+'</td><td class="n">'+fmt(tc)+'</td><td></td></tr>')+'</div>';
};
V_.tb=function(){
  var b=bal(),td=0,tc=0,rows=ACC.map(function(a){var n=r2(b[a[0]].dr-b[a[0]].cr),d=n>0?n:0,c=n<0?-n:0;td+=d;tc+=c;return '<tr><td class="n">'+a[0]+'</td><td>'+t('A'+a[0])+'</td><td class="n">'+fmt(b[a[0]].dr)+'</td><td class="n">'+fmt(b[a[0]].cr)+'</td><td class="n">'+(d?fmt(d):'')+'</td><td class="n">'+(c?fmt(c):'')+'</td></tr>'});
  var ok=Math.abs(td-tc)<.01;
  $('#view').innerHTML=toolbar('<button class="btn ghost" data-a="xl" data-r="tb">'+t('xl')+'</button><button class="btn ghost" data-a="print">'+t('print')+'</button>')+'<div class="card" id="rep"><h3>'+t('tb')+'</h3>'+table([[t('no'),1],[t('acc')],[t('debit')+' ('+t('total')+')',1],[t('credit_')+' ('+t('total')+')',1],[t('debit'),1],[t('credit_'),1]],rows,'<tr><td colspan="4">'+t('total')+'</td><td class="n">'+fmt(td)+'</td><td class="n">'+fmt(tc)+'</td></tr>')+'<div class="ok-box '+(ok?'good':'bad')+'">'+(ok?'✓ '+t('tb_ok'):'✕ '+t('tb_bad'))+'</div></div>';
};
function line(l,v,cls){return '<tr class="'+(cls||'')+'"><td>'+l+'</td><td class="n '+(v<0?'neg':'')+'">'+fmt(v)+'</td></tr>'}
V_.is=function(){
  var f=figures(),b=f.b,h='<div class="rep"><table style="min-width:0"><tbody>'+'<tr><td colspan="2"><h4>'+t('rev')+'</h4></td></tr>'+line(t('A4000'),f.rev)+'<tr><td colspan="2"><h4>'+t('cogs')+'</h4></td></tr>'+line(t('A5000'),f.cogs)+line(t('gp'),f.gp,'big')+'<tr><td colspan="2"><h4>'+t('opex')+'</h4></td></tr>'+EXPACC.map(function(a){return line(t('A'+a),net(b,a))}).join('')+line(t('opex'),f.ex,'big')+line(f.np>=0?t('net_profit'):t('net_loss'),f.np,'big')+'</tbody></table></div>';
  $('#view').innerHTML=toolbar('<button class="btn ghost" data-a="xl" data-r="is">'+t('xl')+'</button><button class="btn ghost" data-a="print">'+t('print')+'</button>')+'<div class="card" id="rep" style="max-width:640px"><h3>'+t('is')+'</h3>'+h+'</div>';
};
V_.bs=function(){
  var f=figures(),b=f.b;
  var A=[['1000'],['1100'],['1200'],['1300']].map(function(a){return line(t('A'+a[0]),net(b,a[0]))}).join('');
  var ta=r2(net(b,'1000')+net(b,'1100')+net(b,'1200')+net(b,'1300'));
  var L=['2000','2100'].map(function(a){return line(t('A'+a),-net(b,a))}).join(''),tl=r2(-net(b,'2000')-net(b,'2100'));
  var eq=line(t('A3000'),-net(b,'3000'))+line(t('cur_p'),f.np),te=r2(-net(b,'3000')+f.np);
  $('#view').innerHTML=toolbar('<button class="btn ghost" data-a="xl" data-r="bs">'+t('xl')+'</button><button class="btn ghost" data-a="print">'+t('print')+'</button>')+'<div class="card" id="rep" style="max-width:640px"><h3>'+t('bs')+'</h3><div class="rep"><table style="min-width:0"><tbody><tr><td colspan="2"><h4>'+t('assets')+'</h4></td></tr>'+A+line(t('tot_a'),ta,'big')+'<tr><td colspan="2"><h4>'+t('liab')+'</h4></td></tr>'+L+'<tr><td colspan="2"><h4>'+t('equity')+'</h4></td></tr>'+eq+line(t('tot_le'),r2(tl+te),'big')+'</tbody></table></div><div class="ok-box '+(Math.abs(ta-tl-te)<.01?'good':'bad')+'">'+(Math.abs(ta-tl-te)<.01?'✓ ':'✕ ')+t('tot_a')+' = '+t('tot_le')+'</div></div>';
};
/* ---------- modals ---------- */
function openM(html,wide){var m=$('#modal');$('#mbox').className='mbox'+(wide?' wide':'');$('#mbox').innerHTML=html;m.hidden=false}
function closeM(){$('#modal').hidden=true}
function opts(arr,ph){return '<option value="">'+ph+'</option>'+arr.map(function(a){return '<option value="'+a[0]+'">'+esc(a[1])+'</option>'}).join('')}
function newInv(type,ed){
  var isS=type==='sale',parties=(isS?S.customers:S.suppliers).map(function(p){return [p.id,p.name]});
  openM('<h3>'+t(isS?'new_sale':'new_purch')+'</h3><div class="f"><div><label>'+t('party')+'</label><select class="in" id="fp">'+opts(parties,t(isS?'sel_cust':'sel_supp'))+'</select></div><div><label>'+t('date')+'</label><input class="in" type="date" id="fd" value="'+today()+'"></div></div><div class="lines" id="lines"></div><button class="btn ghost sm" data-a="addline">'+t('add_line')+'</button><div class="f" style="margin-top:12px"><div><label>'+t('vatrate')+'</label><select class="in" id="fv"><option value="14">14%</option><option value="0">'+t('none')+'</option></select></div><div><label>'+t('paidnow')+'</label><input class="in" type="number" min="0" step="0.01" id="fpaid" value="0"></div></div><div class="sum" id="sum"></div><div class="acts"><button class="btn ghost" data-a="closem">'+t('cancel')+'</button><button class="btn" data-a="saveinv" data-t="'+type+'">'+t('save')+'</button></div>',true);
  S._t=type;S._edit=ed?ed.id:null;
  if(ed){$('#fp').value=ed.partyId;$('#fd').value=ed.date;$('#fv').value=String(ed.rate);$('#fpaid').value=ed.paid;$('#lines').innerHTML='';ed.lines.forEach(function(l){addLine();var r=$('#lines .ln:last-child');$('.sel',r).value=l.itemId;$('.q',r).value=l.qty;$('.p',r).value=l.price});var h=document.querySelector('#mbox h3');h.textContent=t('edit')+' '+ed.no}else addLine();calc();
}
function addLine(){
  var d=document.createElement('div');d.className='ln';
  var o=S.items.map(function(i){return [i.id,i.name+(S._t==='sale'?' ('+t('avail')+' '+fmt(i.qty+oldQty(i.id),0)+')':'')]});
  d.innerHTML='<div class="it"><select class="in sel">'+opts(o,t('sel_item'))+'</select></div><div><span class="lb">'+t('qty')+'</span><input class="in q" type="number" min="0" step="any" value="1" inputmode="decimal"><span class="hint"></span></div><div><span class="lb">'+t('price')+'</span><input class="in p" type="number" min="0" step="0.01" inputmode="decimal"></div><div><span class="lb">'+t('linetot')+'</span><div class="tot">0.00</div></div><button class="x" data-a="rmline">×</button>';
  $('#lines').appendChild(d);
}
function oldQty(id){var e=S._edit?S.invoices.filter(function(x){return x.id==S._edit})[0]:null;if(!e||e.type!=='sale')return 0;var q=0;e.lines.forEach(function(l){if(l.itemId==id)q+=l.qty});return q}
function stockUsed(){var u={};document.querySelectorAll('#lines .ln').forEach(function(r){var id=$('.sel',r).value;if(id)u[id]=(u[id]||0)+(+$('.q',r).value||0)});return u}
function calc(){
  var sub=0,used=S._t==='sale'?stockUsed():null,bad=false;
  document.querySelectorAll('#lines .ln').forEach(function(r){
    var q=+$('.q',r).value||0,p=+$('.p',r).value||0,lt=r2(q*p),id=$('.sel',r).value,h=$('.hint',r);
    $('.tot',r).textContent=fmt(lt);sub+=lt;
    if(used&&id){var it=itemById(id),av=it.qty+oldQty(id),left=r2(av-used[id]);h.textContent=t('avail')+': '+fmt(av,0)+' | '+t('left')+': '+fmt(left,0);h.className='hint'+(left<0?' bad':'');if(left<0)bad=true}else if(h){h.textContent='';}
  });
  sub=r2(sub);var rate=+$('#fv').value,vat=r2(sub*rate/100),tot=r2(sub+vat),paid=+$('#fpaid').value||0,over=paid>tot+.001;
  $('#sum').innerHTML='<div><span>'+t('sub')+'</span><span>'+fmt(sub)+'</span></div><div><span>'+t('vat')+' '+rate+'%</span><span>'+fmt(vat)+'</span></div><div class="t"><span>'+t('grand')+'</span><span>'+fmt(tot)+'</span></div><div><span>'+t('paid')+'</span><span>'+fmt(paid)+'</span></div><div class="'+(over?'bad':'')+'"><span>'+t('due')+'</span><span>'+fmt(tot-paid)+'</span></div>'+(over?'<div class="bad"><span>'+t('e_over')+'</span></div>':'')+(bad?'<div class="bad"><span>'+t('e_stock2')+'</span></div>':'');
}
function saveInv(type){
  var pid=+$('#fp').value;if(!pid&&type!=='sale'){return toast(t('e_party'))}if(!pid){return toast(t('e_party'))}
  var lines=[],need={};
  var badrow=false;document.querySelectorAll('#lines .ln').forEach(function(r){var id=+$('.sel',r).value,q=+$('.q',r).value,p=+$('.p',r).value;if(!id&&!(q>0&&p>0))return;if(!id||!(q>0)||!(p>=0)||$('.p',r).value===''){badrow=true;return}lines.push({itemId:id,qty:q,price:p});need[id]=(need[id]||0)+q});
  if(badrow)return toast(t('e_row'));
  if(!lines.length)return toast(t('e_lines'));
  var snap=null,old=null;if(S._edit){snap=JSON.stringify(S);old=S.invoices.filter(function(x){return x.id==S._edit})[0];var er=voidInvoice(old);if(er){S=JSON.parse(snap);return toast(er)}}
  if(type==='sale'){for(var k in need){var it=itemById(k);if(it.qty<need[k]){if(snap)S=JSON.parse(snap);return toast(t('e_stock')+': '+it.name)}}}
  var tt=sumInv(lines,+$('#fv').value),pd=+$('#fpaid').value||0;if(pd<0||pd>tt.total+.001){if(snap)S=JSON.parse(snap);return toast(t('e_over'))}
  var ni=addInvoice(type,$('#fd').value||today(),pid,lines,+$('#fv').value,pd);if(old){ni.replaces=old.no;old.replacedBy=ni.no}S._edit=null;
  save();closeM();toast(t('saved'));render();
}
function viewInv(id){
  var i=S.invoices.filter(function(x){return x.id==id})[0],p=partyById(i.type,i.partyId),s=invStatus(i);
  var rows=i.lines.map(function(l){var it=itemById(l.itemId);return '<tr><td>'+esc(it.name)+'</td><td class="n">'+fmt(l.qty,0)+'</td><td class="n">'+fmt(l.price)+'</td><td class="n">'+fmt(l.qty*l.price)+'</td></tr>'}).join('');
  var due=r2(i.total-i.paid);
  openM('<div id="invbox"><div class="inv-h"><div><h3>'+t(i.type==='sale'?'sale_inv':'purch_inv')+' '+i.no+(i.replaces?' <small style="color:var(--mut);font-size:13px">('+t('replaces')+' '+i.replaces+')</small>':'')+'</h3><div style="color:var(--mut)">'+i.date+'</div></div><div style="text-align:end"><b>'+esc(p?p.name:'')+'</b><div style="color:var(--mut)">'+esc(p?p.phone:'')+'</div><span class="pill '+s[0]+'">'+s[1]+'</span></div></div>'+table([[t('item')],[t('qty'),1],[t('price'),1],[t('total'),1]],[rows])+'<div class="sum"><div><span>'+t('sub')+'</span><span>'+fmt(i.sub)+'</span></div><div><span>'+t('vat')+' '+i.rate+'%</span><span>'+fmt(i.vat)+'</span></div><div class="t"><span>'+t('grand')+'</span><span>'+fmt(i.total)+'</span></div><div><span>'+t('paid')+'</span><span>'+fmt(i.paid)+'</span></div><div><span>'+t('due')+'</span><span>'+fmt(due)+'</span></div></div></div>'+(due>0&&!i.void?'<div class="f" style="margin-top:14px"><div><label>'+t('amount')+'</label><input class="in" type="number" id="payamt" min="0" step="0.01" value="'+due+'"></div><div style="align-self:end"><button class="btn" data-a="paynow" data-id="'+i.id+'">'+t('pay')+'</button></div></div>':'')+'<div class="acts">'+(i.void?'':'<button class="btn ghost" data-a="editinv" data-id="'+i.id+'">'+t('edit')+'</button><button class="btn ghost" style="color:var(--bad)" data-a="voidinv" data-id="'+i.id+'">'+t('void')+'</button>')+'<button class="btn ghost" data-a="printinv">'+t('print')+'</button><button class="btn ghost" data-a="closem">'+t('close')+'</button></div>',true);
}
function newParty(type){openM('<h3>'+t(type==='sale'?'new_cust':'new_supp')+'</h3><div class="f"><div><label>'+t('name')+'</label><input class="in" id="fn"></div><div><label>'+t('phone')+'</label><input class="in" id="fph" inputmode="tel"></div></div><div class="acts"><button class="btn ghost" data-a="closem">'+t('cancel')+'</button><button class="btn" data-a="saveparty" data-t="'+type+'">'+t('save')+'</button></div>')}
function newItem(){openM('<h3>'+t('new_item')+'</h3><div class="f"><div><label>'+t('name')+'</label><input class="in" id="fn"></div><div><label>'+t('sku')+'</label><input class="in" id="fsku"></div><div><label>'+t('unit')+'</label><select class="in" id="fu"><option value="pc">'+t('pc')+'</option><option value="kg">'+t('kg')+'</option><option value="lt">'+t('lt')+'</option><option value="bx">'+t('bx')+'</option></select></div><div><label>'+t('sellp')+'</label><input class="in" type="number" id="fpr" min="0" step="0.01"></div></div><div class="acts"><button class="btn ghost" data-a="closem">'+t('cancel')+'</button><button class="btn" data-a="saveitem">'+t('save')+'</button></div>')}
function newExp(){openM('<h3>'+t('new_exp')+'</h3><div class="f"><div><label>'+t('desc')+'</label><input class="in" id="fn"></div><div><label>'+t('acc')+'</label><select class="in" id="fa">'+EXPACC.map(function(a){return '<option value="'+a+'">'+t('A'+a)+'</option>'}).join('')+'</select></div><div><label>'+t('amount')+'</label><input class="in" type="number" id="fam" min="0" step="0.01"></div><div><label>'+t('date')+'</label><input class="in" type="date" id="fd" value="'+today()+'"></div></div><div class="acts"><button class="btn ghost" data-a="closem">'+t('cancel')+'</button><button class="btn" data-a="saveexp">'+t('save')+'</button></div>')}
function newJe(){var o=ACC.map(function(a){return '<option value="'+a[0]+'">'+an(a[0])+'</option>'}).join('');openM('<h3>'+t('new_je')+'</h3><div class="f"><div class="full"><label>'+t('desc')+'</label><input class="in" id="fn"></div><div><label>'+t('debit')+'</label><select class="in" id="fdr">'+o+'</select></div><div><label>'+t('credit_')+'</label><select class="in" id="fcr">'+o+'</select></div><div><label>'+t('amount')+'</label><input class="in" type="number" id="fam" min="0" step="0.01"></div><div><label>'+t('date')+'</label><input class="in" type="date" id="fd" value="'+today()+'"></div></div><div class="acts"><button class="btn ghost" data-a="closem">'+t('cancel')+'</button><button class="btn" data-a="saveje">'+t('save')+'</button></div>')}
/* ---------- export ---------- */
function printEl(html){var z=$('#printzone');z.innerHTML='<div style="text-align:center;margin-bottom:12px"><b style="font-size:22px">'+(lang==='ar'?'دفتر':'Daftar')+'</b></div>'+html+'<div style="text-align:center;margin-top:20px;font-size:12px">'+t('credit')+' '+t('author')+'</div>';z.dir=document.documentElement.dir;window.print();setTimeout(function(){z.innerHTML=''},500)}
function excel(name){
  var el=$('#rep');if(!el)return;var tb=el.querySelector('table');
  var cl=tb?tb.cloneNode(true):null;if(cl)cl.querySelectorAll('button').forEach(function(x){x.remove()});var html='<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body><table dir="'+document.documentElement.dir+'" border="1">'+(cl?cl.innerHTML:'')+'</table></body></html>';
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+html],{type:'application/vnd.ms-excel;charset=utf-8'}));a.download='daftar-'+name+'-'+today()+'.xls';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
}
/* ---------- events ---------- */
document.addEventListener('click',function(e){
  var n=e.target.closest('.nv');if(n){view=n.dataset.v;render();window.scrollTo(0,0);return}
  var b=e.target.closest('[data-a]');if(!b){if(e.target.id==='modal')closeM();return}
  var a=b.dataset.a,id=b.dataset.id,ty=b.dataset.t;
  if(a==='newinv')newInv(ty);else if(a==='addline')addLine();else if(a==='rmline'){var ls=document.querySelectorAll('#lines .ln');if(ls.length>1){b.parentNode.remove();calc()}}
  else if(a==='saveinv')saveInv(ty);else if(a==='closem')closeM();else if(a==='view')viewInv(id);
  else if(a==='paynow'){var inv=S.invoices.filter(function(x){return x.id==id})[0],am=+$('#payamt').value;if(!(am>0))return toast(t('e_amt'));payInvoice(inv,am,today());save();closeM();toast(t('saved'));render()}
  else if(a==='editinv'){var ei=S.invoices.filter(function(x){return x.id==id})[0];newInv(ei.type,ei)}
  else if(a==='voidinv'){if(!confirm(t('void_q')))return;var vi=S.invoices.filter(function(x){return x.id==id})[0],sn=JSON.stringify(S),er=voidInvoice(vi);if(er){S=JSON.parse(sn);return toast(er)}save();closeM();toast(t('voided'));render()}
  else if(a==='delje'){if(!confirm(t('del_q')))return;var dj=S.journal.filter(function(x){return x.id==id})[0];if(dj&&!dj.rev){reverseJe(dj,today());save();toast(t('voided'));render()}}
  else if(a==='newparty')newParty(ty);else if(a==='saveparty'){var nm=$('#fn').value.trim();if(!nm)return toast(t('e_name'));(ty==='sale'?S.customers:S.suppliers).push({id:uid(),name:nm,phone:$('#fph').value.trim()});save();closeM();toast(t('saved'));render()}
  else if(a==='newitem')newItem();else if(a==='saveitem'){var nm2=$('#fn').value.trim();if(!nm2)return toast(t('e_name'));S.items.push({id:uid(),name:nm2,sku:$('#fsku').value.trim(),unit:$('#fu').value,cost:0,val:0,qty:0,price:+$('#fpr').value||0});save();closeM();toast(t('saved'));render()}
  else if(a==='newexp')newExp();else if(a==='saveexp'){var am2=+$('#fam').value;if(!(am2>0))return toast(t('e_amt'));var ds=$('#fn').value.trim()||t('A'+$('#fa').value);post($('#fd').value||today(),ds,'exp',[[$('#fa').value,am2,0],['1000',0,am2]]);save();closeM();toast(t('saved'));render()}
  else if(a==='newje')newJe();else if(a==='saveje'){var am3=+$('#fam').value,dr=$('#fdr').value,cr=$('#fcr').value;if(!(am3>0))return toast(t('e_amt'));if(dr===cr)return toast(t('e_je'));post($('#fd').value||today(),$('#fn').value.trim()||t('new_je'),'man',[[dr,am3,0],[cr,0,am3]]);save();closeM();toast(t('saved'));render()}
  else if(a==='print'){var r=$('#rep');if(r)printEl(r.innerHTML)}
  else if(a==='printinv')printEl($('#invbox').innerHTML);
  else if(a==='xl')excel(b.dataset.r);
});
document.addEventListener('input',function(e){
  if(e.target.id==='flt'){var q=e.target.value.toLowerCase();document.querySelectorAll('#rep tbody tr[data-s]').forEach(function(r){r.style.display=r.dataset.s.indexOf(q)>-1?'':'none'})}
  else if(e.target.closest&&(e.target.closest('#lines')||e.target.id==='fpaid'))calc();
});
document.addEventListener('change',function(e){
  if(e.target.id==='fv'||e.target.id==='fpaid')calc();
  if(e.target.classList&&e.target.classList.contains('sel')){var it=itemById(e.target.value),row=e.target.closest('.ln'),p=$('.p',row);if(it&&p)p.value=S._t==='sale'?it.price:(it.cost||'');calc()}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeM()});
$('#langBtn').addEventListener('click',function(){setLang(lang==='ar'?'en':'ar')});
/* ---------- boot ---------- */
var st=document.createElement('style');st.textContent='@keyframes grow{from{transform:scaleY(0)}}@keyframes dash{from{stroke-dasharray:0 264}}';document.head.appendChild(st);
load();lang=S.lang||'ar';var hv=location.hash.slice(1);if(V_[hv])view=hv;if(/lang=en/.test(location.search))lang='en';document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';render();
if(/fast/.test(location.search)){document.body.classList.remove('loading');document.body.classList.add('ready');document.querySelectorAll('#loader,.curtain').forEach(function(x){x.style.display='none'})}
var n=0,ldn=$('#ldn'),ldb=$('#ldb');
var iv=setInterval(function(){n+=Math.ceil(Math.random()*9);if(n>=100){n=100;clearInterval(iv);setTimeout(function(){document.body.classList.remove('loading');document.body.classList.add('ready');setTimeout(function(){var l=$('#loader');if(l)l.style.display='none'},1500)},250)}ldn.textContent=n;ldb.style.width=n+'%'},45);
window.daftarReset=function(){if(confirm(t('reset_q'))){localStorage.removeItem(KEY);seed();render()}};
})();
