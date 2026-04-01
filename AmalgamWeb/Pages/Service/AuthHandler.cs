using Microsoft.AspNetCore.Components;
using System.Net;
using System.Net.Http.Headers;

namespace AmalgamWeb.Pages.Service
{
    public class AuthHandler: DelegatingHandler
    {
        private readonly AuthState authState;
        private readonly NavigationManager navigation;
        public AuthHandler(AuthState authState, NavigationManager navigation) 
        { 
            this.authState = authState;
            this.navigation = navigation;
        }

        protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            if (!string.IsNullOrEmpty(authState.Token))
            {
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", authState.Token);
            }

            var response = await base.SendAsync(request, cancellationToken);

            if (response.StatusCode == System.Net.HttpStatusCode.Unauthorized)
            {
                authState.Logout();   // clear token safely
                navigation.NavigateTo("/", true);
            }
            return response;
        }
    }
}
