import { usePathname, useSearchParams } from 'next/navigation';
import querystring from 'querystring';

export const useReturnTo = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const query = Object.fromEntries(searchParams?.entries() || []);
    if (query.returnTo) {
        delete query.returnTo
    }
    const queryString = querystring.stringify(query);
    const returnPath = `${pathname}${queryString ? `?${queryString}` : ''}`;

    return btoa(returnPath);
};
