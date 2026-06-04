import router from './fuseo/routing.js';
import Fulfiliprep from './controllers/Fulfiliprep.js';
import API from './controllers/API.js'; 

router.get(`/`, Fulfiliprep.home)

router.get(`/sign-up`, Fulfiliprep.signup)
router.get(`/dash`, Fulfiliprep.dashboard)
router.get(`/super`, Fulfiliprep.super)
router.get(`/payment/[plan]/[interval]`, Fulfiliprep.payment)
router.post(`/client-secret`, Fulfiliprep.clientSecret)
router.get('/return', Fulfiliprep.return)
router.get('/trader/[url]', Fulfiliprep.home);

router.post('/api/create-user',Fulfiliprep.createUser)
router.post('/api/set-password',Fulfiliprep.setPassword)

router.get('/api/dashboard', API.dashboard)

router.post('/api/create-customer',API.createCustomer)
router.post('/api/delete-customer',API.deleteCustomer)
router.post('/api/update-customer',API.updateCustomer)
router.post('/api/get-customers',API.getCustomers)

 