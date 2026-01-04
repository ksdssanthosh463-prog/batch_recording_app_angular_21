import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { GlobalConstant } from '../constants/Global.constant';

export const authGuard: CanActivateFn = (route, state) => {
  const userData = localStorage.getItem(GlobalConstant.Local_Key_Admin);
  const router=inject(Router)

  if (userData!=null) {
     return true;

  }
  else{
   router.navigate(['/login']);
    return false;
  }
};
