import {getStore} from '@netlify/blobs';
import {participationHandler} from '../lib/participation-api.mjs';
export default participationHandler(getStore);
