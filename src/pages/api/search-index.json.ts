import { getSearchIndex } from '../../lib/searchIndex';

export const GET = async () => Response.json(await getSearchIndex());
