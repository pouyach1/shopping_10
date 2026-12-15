import { Navigate, Route, Routes, useSearchParams } from 'react-router-dom';

import { useProfileAuth } from '../../hooks/useProfileAuth';

import { ProfileAccountHub } from './ProfileAccountHub';
import { ProfileAccountInfo } from './ProfileAccountInfo';
import { ProfileCart } from './ProfileCart';
import { ProfileHome } from './ProfileHome';
import { ProfileOrders } from './ProfileOrders';
import { ProfileWishlist } from './ProfileWishlist';
import { ProfileLogin } from './ProfileLogin';

import styles from './ProfilePage.module.css';

const LEGACY_SECTION_REDIRECTS: Record<string, string> = {
  orders: '/profile/orders',
  wishlist: '/profile/wishlist',
  cart: '/profile/cart',
  account: '/profile/account',
};

function ProfileIndex() {
  const [params] = useSearchParams();
  const legacyPath = LEGACY_SECTION_REDIRECTS[params.get('section') ?? ''];
  if (legacyPath) return <Navigate to={legacyPath} replace />;
  return <ProfileHome />;
}

export function ProfilePage() {
  const { isAuthenticated } = useProfileAuth();

  return (
    <div className={styles.page} dir="rtl">
      {isAuthenticated ? (
        <Routes>
          <Route element={<ProfileAccountHub />}>
            <Route index element={<ProfileIndex />} />
            <Route path="orders" element={<ProfileOrders />} />
            <Route path="wishlist" element={<ProfileWishlist />} />
            <Route path="cart" element={<ProfileCart />} />
            <Route path="account" element={<ProfileAccountInfo />} />
            <Route path="*" element={<Navigate to="/profile" replace />} />
          </Route>
        </Routes>
      ) : (
        <ProfileLogin />
      )}
    </div>
  );
}
