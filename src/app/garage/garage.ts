import { CommonModule } from '@angular/common';
import { ViewEncapsulation, Component, computed, signal } from '@angular/core';
import { GarageOverviewPageComponent } from '../pages/garage-overview/garage-overview';
import { GarageOrdersPageComponent } from '../pages/garage-orders/garage-orders';
import { GarageCustomersPageComponent } from '../pages/garage-customers/garage-customers';
import { GarageInventoryPageComponent } from '../pages/garage-inventory/garage-inventory';
import { GarageMechanicsPageComponent } from '../pages/garage-mechanics/garage-mechanics';
import { GarageInvoicesPageComponent } from '../pages/garage-invoices/garage-invoices';
import { GarageHistoryPageComponent } from '../pages/garage-history/garage-history';
import { GarageSidebarComponent } from '../components/garage-sidebar/garage-sidebar';

type GarageRole='admin'|'advisor'|'mechanic';
type GarageView='overview'|'orders'|'customers'|'inventory'|'mechanics'|'invoices'|'history';
type OrderStatus='Estimate'|'Approved'|'In progress'|'Waiting for parts'|'Ready for pickup'|'Completed'|'Cancelled';
interface GarageUser{id:number;name:string;email:string;password:string;role:GarageRole;specialty?:string;}
interface Customer{id:number;name:string;email:string;phone:string;}
interface Vehicle{id:number;customerId:number;registration:string;make:string;model:string;year:number;vin:string;mileage:number;}
interface Part{id:number;sku:string;name:string;stock:number;reorder:number;price:number;}
interface WorkOrder{id:number;number:string;vehicleId:number;complaint:string;mechanicId:number;status:OrderStatus;opened:string;due:string;labor:number;partId:number;partQty:number;}
interface Invoice{id:number;number:string;orderId:number;amount:number;date:string;status:'Draft'|'Issued'|'Paid';}

const today=new Date().toISOString().slice(0,10);
const addDays=(n:number)=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);};
const USERS:GarageUser[]=[
 {id:1,name:'Morgan Blake',email:'admin@pitlane.demo',password:'pitlane-admin',role:'admin'},
 {id:2,name:'Jamie Ford',email:'advisor@pitlane.demo',password:'pitlane-advisor',role:'advisor'},
 {id:3,name:'Alex Cruz',email:'mechanic@pitlane.demo',password:'pitlane-mechanic',role:'mechanic',specialty:'Diagnostics & electrical'},
 {id:4,name:'Riley Park',email:'riley@pitlane.demo',password:'pitlane-mechanic',role:'mechanic',specialty:'Brakes & suspension'},
 {id:5,name:'Sam Patel',email:'sam@pitlane.demo',password:'pitlane-mechanic',role:'mechanic',specialty:'Engine & service'},
];
const CUSTOMERS:Customer[]=[
 {id:1,name:'Amelia Stone',email:'amelia.stone@example.com',phone:'555-0142'},
 {id:2,name:'Noah Bennett',email:'noah.bennett@example.com',phone:'555-0168'},
 {id:3,name:'Sofia Alvarez',email:'sofia.alvarez@example.com',phone:'555-0115'},
 {id:4,name:'Ethan Brooks',email:'ethan.brooks@example.com',phone:'555-0186'},
];
const VEHICLES:Vehicle[]=[
 {id:1,customerId:1,registration:'AB-204-CE',make:'Volvo',model:'XC60',year:2021,vin:'YV4A22RK5M1184201',mileage:48210},
 {id:2,customerId:2,registration:'KJ-771-RM',make:'Toyota',model:'Corolla',year:2018,vin:'JTDEPRAE0JJ604872',mileage:92350},
 {id:3,customerId:3,registration:'ML-390-TX',make:'BMW',model:'330i',year:2022,vin:'3MW5R1J07N8C21046',mileage:27640},
 {id:4,customerId:4,registration:'CP-582-VA',make:'Honda',model:'Civic',year:2019,vin:'2HGFC2F69KH523184',mileage:71420},
];
const PARTS:Part[]=[
 {id:1,sku:'OIL-5W30',name:'5W-30 Synthetic Oil · 1L',stock:24,reorder:8,price:12},
 {id:2,sku:'FLT-OIL-14',name:'Oil Filter · Standard',stock:7,reorder:10,price:18},
 {id:3,sku:'BRK-PAD-F',name:'Front Brake Pad Set',stock:5,reorder:4,price:86},
 {id:4,sku:'AIR-FLT-02',name:'Engine Air Filter',stock:14,reorder:6,price:29},
 {id:5,sku:'BAT-AGM-70',name:'AGM Battery · 70Ah',stock:3,reorder:4,price:168},
];
const ORDERS:WorkOrder[]=[
 {id:2081,number:'RO-2081',vehicleId:1,complaint:'Annual service · oil and filter change',mechanicId:5,status:'In progress',opened:addDays(-1),due:today,labor:145,partId:1,partQty:4},
 {id:2082,number:'RO-2082',vehicleId:2,complaint:'Front brake vibration under load',mechanicId:4,status:'Waiting for parts',opened:today,due:addDays(1),labor:220,partId:3,partQty:1},
 {id:2083,number:'RO-2083',vehicleId:3,complaint:'Intermittent engine warning light',mechanicId:3,status:'Approved',opened:today,due:addDays(2),labor:180,partId:0,partQty:0},
 {id:2084,number:'RO-2084',vehicleId:4,complaint:'Battery and charging system test',mechanicId:3,status:'Ready for pickup',opened:addDays(-2),due:today,labor:95,partId:5,partQty:1},
];
const INVOICES:Invoice[]=[
 {id:1,number:'INV-2081',orderId:2081,amount:193,date:addDays(-1),status:'Issued'},
 {id:2,number:'INV-2082',orderId:2082,amount:306,date:today,status:'Draft'},
 {id:3,number:'INV-2083',orderId:2083,amount:180,date:today,status:'Draft'},
 {id:4,number:'INV-2084',orderId:2084,amount:263,date:addDays(-2),status:'Paid'},
];

@Component({selector:'app-root',standalone:true,imports:[CommonModule, GarageOverviewPageComponent, GarageOrdersPageComponent, GarageCustomersPageComponent, GarageInventoryPageComponent, GarageMechanicsPageComponent, GarageInvoicesPageComponent, GarageHistoryPageComponent, GarageSidebarComponent],templateUrl: './garage.html',
  styleUrl: './garage.css'})
export class GarageComponent{
 readonly self = this;
 readonly today=today;readonly yearNow=new Date().getFullYear();readonly demoAccounts=USERS;readonly orderStatuses:OrderStatus[]=['Estimate','Approved','In progress','Waiting for parts','Ready for pickup','Completed','Cancelled'];
 readonly user=signal<GarageUser|null>(this.read('pitlane-user',null));readonly users=signal<GarageUser[]>(this.read('pitlane-users',USERS));readonly customers=signal<Customer[]>(this.read('pitlane-customers',CUSTOMERS));readonly vehicles=signal<Vehicle[]>(this.read('pitlane-vehicles',VEHICLES));readonly parts=signal<Part[]>(this.read('pitlane-parts',PARTS));readonly orders=signal<WorkOrder[]>(this.read('pitlane-orders',ORDERS));readonly invoices=signal<Invoice[]>(this.read('pitlane-invoices',INVOICES));
 readonly page=signal<GarageView>('overview');readonly email=signal('');readonly password=signal('');readonly authError=signal('');readonly toast=signal('');readonly formError=signal('');
 readonly showOrderForm=signal(false);readonly showCustomerForm=signal(false);readonly showPartForm=signal(false);readonly orderSearch=signal('');readonly orderFilter=signal('All statuses');readonly customerSearch=signal('');readonly partSearch=signal('');readonly historyVehicle=signal(0);
 readonly orderVehicle=signal(1);readonly orderComplaint=signal('');readonly orderMechanic=signal(3);readonly orderDue=signal(addDays(2));readonly orderLabor=signal(120);readonly orderPart=signal(0);readonly orderPartQty=signal(1);
 readonly customerNameInput=signal('');readonly customerEmailInput=signal('');readonly customerPhoneInput=signal('');readonly vehicleRegInput=signal('');readonly vehicleMakeInput=signal('');readonly vehicleModelInput=signal('');readonly vehicleYearInput=signal(new Date().getFullYear());readonly vehicleMileageInput=signal(0);readonly vehicleVinInput=signal('');
 readonly partSkuInput=signal('');readonly partNameInput=signal('');readonly partStockInput=signal(0);readonly partReorderInput=signal(5);readonly partPriceInput=signal(0);
 readonly openOrders=computed(()=>this.orders().filter(o=>!['Completed','Cancelled'].includes(o.status)));
 readonly readyOrders=computed(()=>this.orders().filter(o=>o.status==='Ready for pickup'));
 readonly lowStockParts=computed(()=>this.parts().filter(p=>p.stock<=p.reorder));
 readonly filteredOrders=computed(()=>{const q=this.orderSearch().toLowerCase(),f=this.orderFilter();return this.orders().filter(o=>{const v=this.vehicle(o.vehicleId);return(f==='All statuses'||o.status===f)&&`${o.number} ${o.complaint} ${v?.registration||''} ${this.vehicleName(o.vehicleId)} ${this.customerName(v?.customerId||0)}`.toLowerCase().includes(q)&& (this.user()?.role!=='mechanic'||o.mechanicId===this.user()?.id);}).sort((a,b)=>b.id-a.id);});
 readonly filteredVehicles=computed(()=>{const q=this.customerSearch().toLowerCase();return this.vehicles().filter(v=>`${this.customerName(v.customerId)} ${this.customer(v.customerId)?.email||''} ${this.customer(v.customerId)?.phone||''} ${v.registration} ${v.make} ${v.model} ${v.vin}`.toLowerCase().includes(q));});
 readonly filteredParts=computed(()=>this.parts().filter(p=>`${p.sku} ${p.name}`.toLowerCase().includes(this.partSearch().toLowerCase())));
 readonly availableParts=computed(()=>this.parts().filter(p=>p.stock>0));
 readonly vehiclesOnSite=computed(()=>this.openOrders().filter(o=>!['Estimate','Approved'].includes(o.status)).length);
 readonly unitsOnHand=computed(()=>this.parts().reduce((n,p)=>n+p.stock,0));
 readonly inventoryValue=computed(()=>this.parts().reduce((n,p)=>n+p.stock*p.price,0));
 readonly outstandingTotal=computed(()=>this.invoices().filter(i=>i.status!=='Paid').reduce((n,i)=>n+i.amount,0));
 readonly paidInvoices=computed(()=>this.invoices().filter(i=>i.status==='Paid'));
 readonly todayLabel=new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric'}).format(new Date());readonly greeting=new Date().getHours()<12?'GOOD MORNING':new Date().getHours()<18?'GOOD AFTERNOON':'GOOD EVENING';
 constructor(){setTimeout(()=>{if(this.user()&&!this.canSee(this.page()))this.page.set('overview');},0);}
 navigation():{id:GarageView;label:string;icon:string}[]{const n:{id:GarageView;label:string;icon:string}[]=[{id:'overview',label:'Overview',icon:'⌂'},{id:'orders',label:'Repair orders',icon:'▤'},{id:'customers',label:'Customers & vehicles',icon:'◈'},{id:'inventory',label:'Parts inventory',icon:'▦'},{id:'mechanics',label:'Mechanics',icon:'⚙'},{id:'invoices',label:'Invoices',icon:'＄'},{id:'history',label:'Maintenance history',icon:'↺'}];if(this.user()?.role==='mechanic')return n.filter(x=>['overview','orders','inventory','history'].includes(x.id));return n;}
 canSee(v:GarageView):boolean{return this.navigation().some(x=>x.id===v);}go(v:GarageView):void{if(this.canSee(v))this.page.set(v);}pageTitle():string{return({overview:'Overview',orders:'Repair orders',customers:'Customers & vehicles',inventory:'Parts inventory',mechanics:'Mechanics',invoices:'Invoices',history:'Maintenance history'} as Record<GarageView,string>)[this.page()];}
 firstName():string{return this.user()?.name.split(' ')[0]||'there';}isAdmin():boolean{return this.user()?.role==='admin';}canManageOrders():boolean{return this.user()?.role==='admin'||this.user()?.role==='advisor';}roleName(r:GarageRole):string{return({admin:'Garage manager',advisor:'Service advisor',mechanic:'Mechanic'} as Record<GarageRole,string>)[r];}
 signIn():void{const u=this.users().find(x=>x.email.toLowerCase()===this.email().trim().toLowerCase()&&x.password===this.password());if(!u){this.authError.set('Email or password is not recognized.');return;}this.user.set(u);this.write('pitlane-user',u);this.authError.set('');this.page.set('overview');}
 useDemo(u:GarageUser):void{this.email.set(u.email);this.password.set(u.password);this.authError.set('');}
 signOut():void{this.user.set(null);this.write('pitlane-user',null);this.page.set('overview');}
 mechanics():GarageUser[]{return this.users().filter(u=>u.role==='mechanic');}
 customersById(id:number):Customer|undefined{return this.customers().find(c=>c.id===id);}customer(id:number):Customer|undefined{return this.customersById(id);}customerName(id:number):string{return this.customer(id)?.name||'Customer record missing';}
 vehicle(id:number):Vehicle|undefined{return this.vehicles().find(v=>v.id===id);}vehicleName(id:number):string{const v=this.vehicle(id);return v?`${v.year} ${v.make} ${v.model}`:'Vehicle record missing';}vId(id:number):number{return id;}
 mechanicName(id:number):string{return this.users().find(u=>u.id===id)?.name||'Unassigned';}mechanic(id:number):GarageUser|undefined{return this.users().find(u=>u.id===id&&u.role==='mechanic');}order(id:number):WorkOrder|undefined{return this.orders().find(o=>o.id===id);}
 ordersForMechanic(id:number):number{return this.orders().filter(o=>o.mechanicId===id&&!['Completed','Cancelled'].includes(o.status)).length;}ordersForMechanicList(id:number):WorkOrder[]{return this.orders().filter(o=>o.mechanicId===id&&!['Completed','Cancelled'].includes(o.status));}
 vehicleOrders(id:number):WorkOrder[]{return this.orders().filter(o=>o.vehicleId===id).sort((a,b)=>b.id-a.id);}historyVehicles():Vehicle[]{return(this.historyVehicle()?this.vehicles().filter(v=>v.id===this.historyVehicle()):this.vehicles()).filter(v=>this.vehicleOrders(v.id).length>0);}
 historyCount(id:number):number{return this.vehicleOrders(id).length;}part(id:number):Part|undefined{return this.parts().find(p=>p.id===id);}partStock(id:number):number{return this.part(id)?.stock||1;}
 orderTotal(o:WorkOrder):number{return o.labor+(this.part(o.partId)?.price||0)*o.partQty;}orderEstimate():number{return this.orderLabor()+(this.part(this.orderPart())?.price||0)*this.orderPartQty();}
 createCustomerVehicle():void{if(!this.canManageOrders())return;const name=this.customerNameInput().trim(),email=this.customerEmailInput().trim().toLowerCase(),phone=this.customerPhoneInput().trim(),reg=this.vehicleRegInput().trim().toUpperCase();if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!phone||!reg||!this.vehicleMakeInput().trim()||!this.vehicleModelInput().trim()){this.formError.set('Enter customer contact details and the vehicle registration, make, and model.');return;}if(this.vehicles().some(v=>v.registration.toLowerCase()===reg.toLowerCase())){this.formError.set('A vehicle already uses that registration.');return;}const c:Customer={id:this.nextId(this.customers()),name,email,phone};const v:Vehicle={id:this.nextId(this.vehicles()),customerId:c.id,registration:reg,make:this.vehicleMakeInput().trim(),model:this.vehicleModelInput().trim(),year:this.vehicleYearInput(),vin:this.vehicleVinInput().trim().toUpperCase(),mileage:this.vehicleMileageInput()};this.customers.update(a=>[c,...a]);this.vehicles.update(a=>[v,...a]);this.persist('customers',this.customers());this.persist('vehicles',this.vehicles());this.customerNameInput.set('');this.customerEmailInput.set('');this.customerPhoneInput.set('');this.vehicleRegInput.set('');this.vehicleMakeInput.set('');this.vehicleModelInput.set('');this.vehicleVinInput.set('');this.vehicleMileageInput.set(0);this.formError.set('');this.showCustomerForm.set(false);this.notify(`${v.registration} added to ${name}'s customer file.`);}
 createOrder():void{if(!this.canManageOrders())return;const v=this.vehicle(this.orderVehicle()),m=this.mechanic(this.orderMechanic()),part=this.part(this.orderPart()),qty=this.orderPart()?this.orderPartQty():0;if(!v||!m||!this.orderComplaint().trim()||!this.orderDue()){this.formError.set('Choose a vehicle and mechanic, describe the concern, and set a due date.');return;}if(part&&qty<1){this.formError.set('Part quantity must be at least one.');return;}if(part&&part.stock<qty){this.formError.set(`${part.name} only has ${part.stock} in stock.`);return;}const id=this.nextId(this.orders()),o:WorkOrder={id,number:`RO-${id}`,vehicleId:v.id,complaint:this.orderComplaint().trim(),mechanicId:m.id,status:'Estimate',opened:today,due:this.orderDue(),labor:this.orderLabor(),partId:part?.id||0,partQty:qty};this.orders.update(a=>[o,...a]);if(part)this.parts.update(a=>a.map(p=>p.id===part.id?{...p,stock:p.stock-qty}:p));const invoice:Invoice={id:this.nextId(this.invoices()),number:`INV-${id}`,orderId:id,amount:this.orderTotal(o),date:today,status:'Draft'};this.invoices.update(a=>[invoice,...a]);this.persist('orders',this.orders());this.persist('parts',this.parts());this.persist('invoices',this.invoices());this.orderComplaint.set('');this.orderPart.set(0);this.orderPartQty.set(1);this.formError.set('');this.showOrderForm.set(false);this.notify(`${o.number} created. Parts have been reserved from inventory.`);}
 createPart():void{if(!this.canManageOrders())return;const sku=this.partSkuInput().trim().toUpperCase(),name=this.partNameInput().trim();if(!sku||!name||this.parts().some(p=>p.sku===sku)){this.formError.set('Enter a part name and a unique SKU.');return;}const p:Part={id:this.nextId(this.parts()),sku,name,stock:this.partStockInput(),reorder:this.partReorderInput(),price:this.partPriceInput()};this.parts.update(a=>[p,...a]);this.persist('parts',this.parts());this.partSkuInput.set('');this.partNameInput.set('');this.partStockInput.set(0);this.partPriceInput.set(0);this.formError.set('');this.showPartForm.set(false);this.notify(`${p.sku} added to parts inventory.`);}
 receiveStock(p:Part,qty:number):void{if(!this.canManageOrders())return;this.parts.update(a=>a.map(x=>x.id===p.id?{...x,stock:x.stock+qty}:x));this.persist('parts',this.parts());this.notify(`${qty} units received · ${p.sku}.`);}
 availableTransitions(o:WorkOrder):OrderStatus[]{if(this.user()?.role==='mechanic'){if(o.mechanicId!==this.user()?.id)return[];if(o.status==='Approved'||o.status==='In progress')return['In progress','Waiting for parts','Ready for pickup'];if(o.status==='Waiting for parts')return['Waiting for parts','In progress','Ready for pickup'];return[o.status];}const choices:Record<OrderStatus,OrderStatus[]>={Estimate:['Estimate','Approved','Cancelled'],Approved:['Approved','In progress','Cancelled'], 'In progress':['In progress','Waiting for parts','Ready for pickup'], 'Waiting for parts':['Waiting for parts','In progress','Ready for pickup'], 'Ready for pickup':['Ready for pickup','Completed'],Completed:['Completed'],Cancelled:['Cancelled']};return choices[o.status];}
 canUpdateOrder(o:WorkOrder):boolean{return this.canManageOrders()||(this.user()?.role==='mechanic'&&o.mechanicId===this.user()?.id&&this.availableTransitions(o).length>1);}
 updateOrderStatus(o:WorkOrder,next:OrderStatus):void{if(!this.availableTransitions(o).includes(next)||next===o.status)return;this.orders.update(a=>a.map(x=>x.id===o.id?{...x,status:next}:x));this.persist('orders',this.orders());this.notify(`${o.number} moved to ${next}.`);}
 issueInvoice(i:Invoice):void{if(!this.canManageOrders()||i.status!=='Draft')return;this.invoices.update(a=>a.map(x=>x.id===i.id?{...x,status:'Issued'}:x));this.persist('invoices',this.invoices());this.notify(`${i.number} issued to ${this.customerName(this.vehicle(this.order(i.orderId)?.vehicleId||0)?.customerId||0)}.`);}
 markPaid(i:Invoice):void{if(!this.canManageOrders()||i.status!=='Issued')return;this.invoices.update(a=>a.map(x=>x.id===i.id?{...x,status:'Paid'}:x));this.persist('invoices',this.invoices());this.notify(`${i.number} recorded as paid.`);}
 showHistory(id:number):void{this.historyVehicle.set(id);this.go('history');}
 statusClass(s:OrderStatus):string{return({'Estimate':'state-estimate','Approved':'state-approved','In progress':'state-progress','Waiting for parts':'state-waiting','Ready for pickup':'state-ready','Completed':'state-complete','Cancelled':'state-cancelled'} as Record<OrderStatus,string>)[s];}
 invoiceClass(s:Invoice['status']):string{return({'Draft':'state-estimate','Issued':'state-waiting','Paid':'state-complete'} as Record<Invoice['status'],string>)[s];}
 initials(s:string):string{return(s||'?').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();}money(n:number):string{return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);}
 shortDate(d:string):string{return new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'}).format(new Date(`${d}T00:00:00`));}
 private nextId(a:{id:number}[]):number{return Math.max(0,...a.map(x=>x.id))+1;}
 private notify(s:string):void{this.toast.set(s);setTimeout(()=>{if(this.toast()===s)this.toast.set('');},4000);}
 private persist(k:string,v:unknown):void{this.write(`pitlane-${k}`,v);}private read<T>(k:string,fallback:T):T{try{const s=localStorage.getItem(k);return s?JSON.parse(s) as T:fallback;}catch{return fallback;}}
 private write(k:string,v:unknown):void{try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));}catch{this.notify('Browser storage is full. Changes may not persist.');}}
}
